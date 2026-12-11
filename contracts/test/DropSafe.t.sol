// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {DropSafe} from "../src/DropSafe.sol";
import {MockUSD8} from "../src/mocks/MockUSD8.sol";
import {Signing} from "./Signing.sol";

contract DropSafeTest is Test {
    MockUSD8 token;
    DropSafe ds;
    address treasury = makeAddr("treasury");
    address merchant = makeAddr("merchant");
    address otherMerchant = makeAddr("otherMerchant");
    address rider = makeAddr("rider");
    address relayer = makeAddr("relayer");
    address shopper = makeAddr("shopperAgent");
    address ops = makeAddr("opsAgent");
    address dispatch = makeAddr("dispatchAgent");
    address attacker = makeAddr("attacker");
    address buyer;
    uint256 buyerKey;

    bytes32 constant ID = keccak256("order-1");
    bytes32 constant CODE = keccak256("secret-code");
    uint256 constant PRICE = 50e6;
    uint64 deadline;

    function setUp() public {
        (buyer, buyerKey) = makeAddrAndKey("buyer");
        token = new MockUSD8();
        ds = new DropSafe(IERC20(address(token)), treasury);
        token.mint(buyer, 1_000e6);
        vm.prank(buyer);
        token.approve(address(ds), type(uint256).max);
        deadline = uint64(block.timestamp + 2 days);
    }

    function _pay() internal {
        vm.prank(buyer);
        ds.pay(ID, merchant, PRICE, deadline, _h(ID, CODE));
    }

    function _assign() internal {
        vm.prank(merchant);
        ds.assign(ID, rider, 3e6);
    }

    function _status() internal view returns (DropSafe.Status s) {
        (,,,,,, s,,,) = ds.orders(ID);
    }

    function _h(bytes32 id, bytes32 code) internal pure returns (bytes32) {
        return keccak256(abi.encode(id, code));
    }

    function _none() internal pure returns (address[] memory) {
        return new address[](0);
    }

    // ---------------------------------------------------------------- happy path

    function test_payHoldsFundsInEscrow() public {
        _pay();
        assertEq(token.balanceOf(address(ds)), PRICE);
        assertEq(token.balanceOf(merchant), 0);
        assertEq(uint8(_status()), uint8(DropSafe.Status.Paid));
    }

    function test_releaseSplitsMoney() public {
        _pay();
        _assign();
        vm.prank(rider);
        assertTrue(ds.release(ID, CODE));
        uint256 fee = PRICE / 100;
        assertEq(token.balanceOf(rider), 3e6);
        assertEq(token.balanceOf(treasury), fee);
        assertEq(token.balanceOf(merchant), PRICE - fee - 3e6);
        assertEq(token.balanceOf(address(ds)), 0);
        (,,, uint32 delivered,) = ds.payees(merchant);
        assertEq(delivered, 1);
    }

    function test_relayerCanSubmitCorrectCode() public {
        _pay();
        _assign();
        vm.prank(relayer);
        assertTrue(ds.release(ID, CODE));
        assertEq(token.balanceOf(relayer), 0);
    }

    function test_gaslessPay() public {
        bytes32 codeHash = _h(ID, CODE);
        bytes32 nonce = ds.authorizationNonce(ID, merchant, PRICE, deadline, codeHash);
        (uint8 v, bytes32 r, bytes32 s) = Signing.signReceive(
            vm,
            buyerKey,
            token.DOMAIN_SEPARATOR(),
            Signing.Auth(buyer, address(ds), PRICE, 0, block.timestamp + 1 hours, nonce)
        );
        vm.prank(relayer);
        ds.payWithAuthorization(
            ID, buyer, merchant, PRICE, deadline, codeHash, block.timestamp + 1 hours, v, r, s
        );
        assertEq(token.balanceOf(address(ds)), PRICE);
    }

    function test_gaslessPay_relayerCannotSwapMerchant() public {
        bytes32 codeHash = _h(ID, CODE);
        bytes32 nonce = ds.authorizationNonce(ID, merchant, PRICE, deadline, codeHash);
        (uint8 v, bytes32 r, bytes32 s) = Signing.signReceive(
            vm,
            buyerKey,
            token.DOMAIN_SEPARATOR(),
            Signing.Auth(buyer, address(ds), PRICE, 0, block.timestamp + 1 hours, nonce)
        );
        vm.prank(relayer);
        vm.expectRevert();
        ds.payWithAuthorization(
            ID, buyer, attacker, PRICE, deadline, codeHash, block.timestamp + 1 hours, v, r, s
        );
    }

    // ---------------------------------------------------------------- delivery code

    function test_wrongCodeThreeTimesLocks() public {
        _pay();
        _assign();
        vm.startPrank(rider);
        assertFalse(ds.release(ID, bytes32("guess1")));
        assertFalse(ds.release(ID, bytes32("guess2")));
        assertFalse(ds.release(ID, bytes32("guess3")));
        vm.stopPrank();
        assertEq(uint8(_status()), uint8(DropSafe.Status.Locked));
        vm.prank(rider);
        vm.expectRevert(abi.encodeWithSelector(DropSafe.BadStatus.selector, DropSafe.Status.Locked));
        ds.release(ID, CODE);
    }

    function test_strangerWrongCodeDoesNotCount() public {
        _pay();
        _assign();
        vm.prank(attacker);
        vm.expectRevert(DropSafe.WrongDeliveryCode.selector);
        ds.release(ID, bytes32("guess"));
        (,,,,,,, uint8 tries,,) = ds.orders(ID);
        assertEq(tries, 0);
    }

    function test_buyerUnlocksWithNewCode() public {
        test_wrongCodeThreeTimesLocks();
        bytes32 newCode = keccak256("new");
        vm.prank(buyer);
        ds.unlock(ID, _h(ID, newCode));
        vm.prank(rider);
        assertTrue(ds.release(ID, newCode));
    }

    function test_cannotReleaseBeforeAssign() public {
        _pay();
        vm.expectRevert(abi.encodeWithSelector(DropSafe.BadStatus.selector, DropSafe.Status.Paid));
        ds.release(ID, CODE);
    }

    // ---------------------------------------------------------------- refunds

    function test_timeoutRefundByAnyoneGoesToBuyer() public {
        _pay();
        vm.prank(attacker);
        vm.expectRevert(DropSafe.TooEarly.selector);
        ds.refund(ID);
        vm.warp(deadline + 1);
        uint256 before = token.balanceOf(buyer);
        vm.prank(attacker);
        ds.refund(ID);
        assertEq(token.balanceOf(buyer), before + PRICE);
        assertEq(token.balanceOf(attacker), 0);
    }

    function test_merchantRefundsAnytime() public {
        _pay();
        vm.prank(merchant);
        ds.refund(ID);
        assertEq(uint8(_status()), uint8(DropSafe.Status.Refunded));
    }

    function test_noDoubleRefundOrRefundAfterDelivery() public {
        _pay();
        _assign();
        vm.prank(rider);
        ds.release(ID, CODE);
        vm.prank(merchant);
        vm.expectRevert(abi.encodeWithSelector(DropSafe.BadStatus.selector, DropSafe.Status.Delivered));
        ds.refund(ID);
    }

    // ---------------------------------------------------------------- ops agent

    function _setOps(uint96 perCall, uint96 periodCap) internal {
        vm.prank(merchant);
        ds.setAgent(
            ops, DropSafe.Role.Ops, perCall, periodCap, 1 days, uint64(block.timestamp + 7 days), _none()
        );
    }

    function test_opsAgentRefundsOnlyToBuyer() public {
        _pay();
        _setOps(100e6, 500e6);
        uint256 before = token.balanceOf(buyer);
        vm.prank(ops);
        assertTrue(ds.agentRefund(ID));
        assertEq(token.balanceOf(buyer), before + PRICE);
        assertEq(token.balanceOf(ops), 0);
    }

    function test_opsAgentOverCapWaitsForApproval() public {
        _pay();
        _setOps(10e6, 500e6);
        vm.prank(ops);
        assertFalse(ds.agentRefund(ID));
        (,,,,,,,, bool needsApproval,) = ds.orders(ID);
        assertTrue(needsApproval);
        assertEq(token.balanceOf(address(ds)), PRICE);
        vm.prank(merchant);
        ds.refund(ID);
        assertEq(uint8(_status()), uint8(DropSafe.Status.Refunded));
    }

    function test_opsAgentCannotRefundOtherMerchantsOrders() public {
        vm.prank(buyer);
        ds.pay(ID, otherMerchant, PRICE, deadline, _h(ID, CODE));
        _setOps(100e6, 500e6);
        vm.prank(ops);
        vm.expectRevert(DropSafe.NotAllowed.selector);
        ds.agentRefund(ID);
    }

    function test_revokedAgentFails() public {
        _pay();
        _setOps(100e6, 500e6);
        vm.prank(merchant);
        ds.revokeAgent(ops);
        vm.prank(ops);
        vm.expectRevert(DropSafe.NotAllowed.selector);
        ds.agentRefund(ID);
    }

    function test_expiredAgentFails() public {
        _pay();
        _setOps(100e6, 500e6);
        vm.warp(block.timestamp + 8 days);
        vm.prank(ops);
        vm.expectRevert(DropSafe.AgentExpired.selector);
        ds.agentRefund(ID);
    }

    function test_cannotHijackSomeoneElsesAgent() public {
        _setOps(100e6, 500e6);
        vm.prank(attacker);
        vm.expectRevert(DropSafe.NotAllowed.selector);
        ds.setAgent(ops, DropSafe.Role.Ops, 1e12, 1e12, 1 days, uint64(block.timestamp + 7 days), _none());
        vm.prank(attacker);
        vm.expectRevert(DropSafe.NotAllowed.selector);
        ds.revokeAgent(ops);
    }

    // ---------------------------------------------------------------- shopping agent

    function _setShopper(uint96 perCall, uint96 periodCap) internal {
        address[] memory allowed = new address[](1);
        allowed[0] = merchant;
        vm.prank(buyer);
        ds.setAgent(
            shopper,
            DropSafe.Role.Shopper,
            perCall,
            periodCap,
            30 days,
            uint64(block.timestamp + 30 days),
            allowed
        );
    }

    function test_shopperBuysInsideMandate() public {
        _setShopper(100e6, 200e6);
        vm.prank(shopper);
        ds.agentPay(ID, merchant, PRICE, deadline, _h(ID, CODE));
        (address b,,,,,,,,,) = ds.orders(ID);
        assertEq(b, buyer);
        assertEq(token.balanceOf(address(ds)), PRICE);
        assertEq(ds.agentRemaining(shopper), 150e6);
    }

    function test_shopperBlockedOutsideMerchantList() public {
        _setShopper(100e6, 200e6);
        vm.prank(shopper);
        vm.expectRevert(DropSafe.MerchantNotInMandate.selector);
        ds.agentPay(ID, attacker, PRICE, deadline, _h(ID, CODE));
    }

    function test_shopperBlockedOverCaps() public {
        _setShopper(60e6, 100e6);
        vm.prank(shopper);
        vm.expectRevert(DropSafe.OverCallCap.selector);
        ds.agentPay(ID, merchant, 70e6, deadline, _h(ID, CODE));

        vm.startPrank(shopper);
        ds.agentPay(keccak256("a"), merchant, 60e6, deadline, _h(keccak256("a"), CODE));
        vm.expectRevert(DropSafe.OverPeriodCap.selector);
        ds.agentPay(keccak256("b"), merchant, 60e6, deadline, _h(keccak256("b"), CODE));
        vm.stopPrank();
    }

    function test_shopperMandateExpires() public {
        _setShopper(100e6, 100e6);
        vm.prank(shopper);
        ds.agentPay(keccak256("a"), merchant, 100e6, deadline, _h(keccak256("a"), CODE));
        vm.warp(block.timestamp + 30 days + 1);
        uint64 later = uint64(vm.getBlockTimestamp() + 1 days);
        vm.prank(shopper);
        vm.expectRevert(DropSafe.AgentExpired.selector);
        ds.agentPay(keccak256("b"), merchant, 100e6, later, _h(keccak256("b"), CODE));
    }

    function test_shopperPeriodResets() public {
        address[] memory allowed = new address[](1);
        allowed[0] = merchant;
        vm.prank(buyer);
        ds.setAgent(
            shopper, DropSafe.Role.Shopper, 100e6, 100e6, 1 days, uint64(block.timestamp + 30 days), allowed
        );
        vm.prank(shopper);
        ds.agentPay(keccak256("a"), merchant, 100e6, deadline, _h(keccak256("a"), CODE));
        assertEq(ds.agentRemaining(shopper), 0);
        vm.warp(block.timestamp + 1 days);
        assertEq(ds.agentRemaining(shopper), 100e6);
        uint64 later = uint64(vm.getBlockTimestamp() + 1 days);
        vm.prank(shopper);
        ds.agentPay(keccak256("b"), merchant, 100e6, later, _h(keccak256("b"), CODE));
    }

    function test_newOwnerDoesNotInheritAllowList() public {
        _setShopper(100e6, 200e6);
        vm.prank(buyer);
        ds.revokeAgent(shopper);
        vm.prank(attacker);
        ds.setAgent(
            shopper, DropSafe.Role.Shopper, 100e6, 200e6, 1 days, uint64(block.timestamp + 1 days), _none()
        );
        assertFalse(ds.shopperMerchants(shopper, attacker, merchant));
    }

    // ---------------------------------------------------------------- dispatch agent

    function test_dispatchAssignsButCannotPay() public {
        _pay();
        vm.prank(merchant);
        ds.setAgent(dispatch, DropSafe.Role.Dispatch, 0, 0, 1 days, uint64(block.timestamp + 1 days), _none());
        vm.prank(dispatch);
        ds.assign(ID, rider, 2e6);
        vm.prank(dispatch);
        vm.expectRevert(DropSafe.NotAllowed.selector);
        ds.agentRefund(ID);
    }

    function test_riderFeeCannotExceedOrder() public {
        _pay();
        vm.prank(merchant);
        vm.expectRevert(DropSafe.BadOrder.selector);
        ds.assign(ID, rider, uint96(PRICE));
    }

    // ---------------------------------------------------------------- confirmation of payee

    function test_payeeVerificationResetsOnRename() public {
        vm.prank(merchant);
        ds.setPayeeName("Northwind Goods");
        ds.verifyPayee(merchant);
        (, bool verified,,,) = ds.payees(merchant);
        assertTrue(verified);
        vm.prank(merchant);
        ds.setPayeeName("Northw1nd Goods");
        (, verified,,,) = ds.payees(merchant);
        assertFalse(verified);
        vm.prank(attacker);
        vm.expectRevert(DropSafe.NotAllowed.selector);
        ds.verifyPayee(attacker);
    }

    // ---------------------------------------------------------------- fuzz

    function testFuzz_splitAlwaysAddsUp(uint96 amount, uint96 riderFee) public {
        amount = uint96(bound(amount, 1, 1_000e6));
        riderFee = uint96(bound(riderFee, 0, amount - amount / 100));
        vm.prank(buyer);
        ds.pay(ID, merchant, amount, deadline, _h(ID, CODE));
        vm.prank(merchant);
        ds.assign(ID, rider, riderFee);
        ds.release(ID, CODE);
        assertEq(token.balanceOf(merchant) + token.balanceOf(rider) + token.balanceOf(treasury), amount);
        assertEq(token.balanceOf(address(ds)), 0);
    }
}

/// Random sequences of pay / assign / release / refund never leave the contract holding a different
/// amount than the sum of its open orders.
contract DropSafeInvariantTest is Test {
    Handler handler;
    DropSafe ds;
    MockUSD8 token;

    function setUp() public {
        token = new MockUSD8();
        ds = new DropSafe(IERC20(address(token)), makeAddr("treasury"));
        handler = new Handler(ds, token);
        targetContract(address(handler));
    }

    function invariant_escrowEqualsOpenOrders() public view {
        assertEq(token.balanceOf(address(ds)), handler.openTotal());
    }
}

contract Handler is Test {
    DropSafe ds;
    MockUSD8 token;
    address merchant = address(0xBEEF);
    address rider = address(0xCAFE);
    bytes32 constant CODE = keccak256("c");
    bytes32[] ids;
    mapping(bytes32 => uint256) open;
    uint256 public openTotal;

    constructor(DropSafe ds_, MockUSD8 token_) {
        ds = ds_;
        token = token_;
        token.approve(address(ds), type(uint256).max);
    }

    function pay(uint96 amount) external {
        amount = uint96(bound(amount, 1, 1_000e6));
        bytes32 id = keccak256(abi.encode(ids.length));
        token.mint(address(this), amount);
        ds.pay(id, merchant, amount, uint64(block.timestamp + 1 days), ds.codeHashOf(id, CODE));
        ids.push(id);
        open[id] = amount;
        openTotal += amount;
    }

    function assignAndRelease(uint256 i) external {
        if (ids.length == 0) return;
        bytes32 id = ids[i % ids.length];
        if (open[id] == 0) return;
        vm.prank(merchant);
        ds.assign(id, rider, 0);
        ds.release(id, CODE);
        openTotal -= open[id];
        open[id] = 0;
    }

    function refund(uint256 i) external {
        if (ids.length == 0) return;
        bytes32 id = ids[i % ids.length];
        if (open[id] == 0) return;
        vm.prank(merchant);
        ds.refund(id);
        openTotal -= open[id];
        open[id] = 0;
    }
}
