// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

interface IERC3009 {
    function receiveWithAuthorization(
        address from,
        address to,
        uint256 value,
        uint256 validAfter,
        uint256 validBefore,
        bytes32 nonce,
        uint8 v,
        bytes32 r,
        bytes32 s
    ) external;
}

/// @title DropSafe
/// @notice Pay on delivery, settled on chain. The buyer's money sits in escrow until the assigned
///         rider presents the buyer's delivery code; then merchant, rider and platform are paid in one
///         transaction. No delivery by the deadline: anyone can refund the buyer.
///         AI agents act through scoped keys: a role, per-call and per-period caps, an expiry,
///         and instant revoke. Refunds can only ever go to the buyer who paid.
contract DropSafe {
    using SafeERC20 for IERC20;

    enum Status {
        None,
        Paid,
        Assigned,
        Delivered,
        Refunded,
        Locked
    }

    enum Role {
        None,
        Shopper, // places orders for its owner (the buyer), inside a mandate
        Ops, // refunds its owner's (the merchant's) orders
        Dispatch // assigns riders to its owner's orders, never moves money
    }

    struct Order {
        address buyer;
        address merchant;
        address rider;
        uint96 amount;
        uint96 riderFee;
        uint64 deadline;
        Status status;
        uint8 wrongTries;
        bool needsApproval;
        bytes32 codeHash;
    }

    struct Agent {
        address owner;
        Role role;
        uint96 perCallCap;
        uint96 periodCap;
        uint32 period;
        uint64 expiry;
        uint64 periodStart;
        uint96 spent;
    }

    struct Payee {
        string name;
        bool verified;
        uint64 nameSetAt;
        uint32 delivered;
        uint32 refunded;
    }

    uint256 public constant FEE_BPS = 100; // 1% platform fee, taken from the merchant's share
    uint8 public constant MAX_WRONG_TRIES = 3;

    IERC20 public immutable token;
    address public immutable owner;
    address public immutable treasury;

    mapping(bytes32 orderId => Order) public orders;
    mapping(address agent => Agent) public agents;
    /// Keyed by owner too, so a new owner of a revoked agent address never inherits an old allow-list.
    mapping(address agent => mapping(address owner => mapping(address merchant => bool))) public
        shopperMerchants;
    mapping(address account => Payee) public payees;

    event OrderPaid(
        bytes32 indexed orderId,
        address indexed buyer,
        address indexed merchant,
        uint256 amount,
        address agent
    );
    event RiderAssigned(bytes32 indexed orderId, address indexed rider, uint256 riderFee, address by);
    event Delivered(bytes32 indexed orderId, uint256 merchantShare, uint256 riderFee, uint256 fee);
    event Refunded(bytes32 indexed orderId, address indexed buyer, uint256 amount, address by);
    event WrongCode(bytes32 indexed orderId, uint8 tries);
    event OrderLocked(bytes32 indexed orderId);
    event OrderUnlocked(bytes32 indexed orderId);
    event ApprovalNeeded(bytes32 indexed orderId, address indexed agent, uint256 amount);
    event AgentSet(
        address indexed agent,
        address indexed owner,
        Role role,
        uint256 perCallCap,
        uint256 periodCap,
        uint64 expiry
    );
    event AgentRevoked(address indexed agent, address indexed owner);
    event PayeeNameSet(address indexed account, string name);
    event PayeeVerified(address indexed account);

    error NotAllowed();
    error BadOrder();
    error BadStatus(Status status);
    error ZeroAmount();
    error ZeroAddress();
    error TooEarly();
    error AgentExpired();
    error OverCallCap();
    error OverPeriodCap();
    error MerchantNotInMandate();
    error WrongDeliveryCode();

    constructor(IERC20 token_, address treasury_) {
        if (address(token_) == address(0) || treasury_ == address(0)) revert ZeroAddress();
        token = token_;
        owner = msg.sender;
        treasury = treasury_;
    }

    // ---------------------------------------------------------------- paying

    /// @notice Pay into escrow with tokens approved to this contract.
    function pay(bytes32 orderId, address merchant, uint256 amount, uint64 deadline, bytes32 codeHash)
        external
    {
        _open(orderId, msg.sender, merchant, amount, deadline, codeHash, address(0));
        token.safeTransferFrom(msg.sender, address(this), amount);
    }

    /// @notice Gasless: the buyer signs an EIP-3009 ReceiveWithAuthorization and anyone submits it.
    ///         The signed nonce commits to every order field, so a relayer can't change the merchant,
    ///         deadline or code.
    function payWithAuthorization(
        bytes32 orderId,
        address buyer,
        address merchant,
        uint256 amount,
        uint64 deadline,
        bytes32 codeHash,
        uint256 validBefore,
        uint8 v,
        bytes32 r,
        bytes32 s
    ) external {
        _open(orderId, buyer, merchant, amount, deadline, codeHash, address(0));
        IERC3009(address(token))
            .receiveWithAuthorization(
                buyer,
                address(this),
                amount,
                0,
                validBefore,
                authorizationNonce(orderId, merchant, amount, deadline, codeHash),
                v,
                r,
                s
            );
    }

    function authorizationNonce(
        bytes32 orderId,
        address merchant,
        uint256 amount,
        uint64 deadline,
        bytes32 codeHash
    ) public view returns (bytes32) {
        return keccak256(abi.encode(address(this), orderId, merchant, amount, deadline, codeHash));
    }

    /// @notice A shopping agent buys for its owner, inside the owner's mandate. Funds come from the
    ///         owner's approval to this contract and still land in escrow, never with the merchant.
    function agentPay(bytes32 orderId, address merchant, uint256 amount, uint64 deadline, bytes32 codeHash)
        external
    {
        Agent storage a = _agent(Role.Shopper, amount);
        address buyer = a.owner;
        if (!shopperMerchants[msg.sender][buyer][merchant]) revert MerchantNotInMandate();
        _open(orderId, buyer, merchant, amount, deadline, codeHash, msg.sender);
        token.safeTransferFrom(buyer, address(this), amount);
    }

    // ---------------------------------------------------------------- delivery

    /// @notice Merchant, or the merchant's dispatch agent, assigns a rider and the rider's fee.
    function assign(bytes32 orderId, address rider, uint96 riderFee) external {
        Order storage o = orders[orderId];
        if (o.status != Status.Paid && o.status != Status.Assigned) revert BadStatus(o.status);
        if (msg.sender != o.merchant) {
            _agent(Role.Dispatch, 0);
            if (agents[msg.sender].owner != o.merchant) revert NotAllowed();
        }
        if (rider == address(0)) revert ZeroAddress();
        if (riderFee > o.amount - _fee(o.amount)) revert BadOrder();
        o.rider = rider;
        o.riderFee = riderFee;
        o.status = Status.Assigned;
        emit RiderAssigned(orderId, rider, riderFee, msg.sender);
    }

    /// @notice Release with the buyer's delivery code. Anyone may submit a correct code (so a relayer
    ///         can pay the gas): the money only ever goes to merchant, rider and treasury. Only the
    ///         assigned rider's wrong guesses count, and the third one locks the order.
    /// @return released false when the rider's code was wrong (the try is recorded, not reverted).
    function release(bytes32 orderId, bytes32 code) external returns (bool released) {
        Order storage o = orders[orderId];
        if (o.status != Status.Assigned) revert BadStatus(o.status);
        if (codeHashOf(orderId, code) != o.codeHash) {
            if (msg.sender != o.rider) revert WrongDeliveryCode();
            uint8 tries = ++o.wrongTries;
            emit WrongCode(orderId, tries);
            if (tries >= MAX_WRONG_TRIES) {
                o.status = Status.Locked;
                emit OrderLocked(orderId);
            }
            return false;
        }
        o.status = Status.Delivered;
        uint256 fee = _fee(o.amount);
        uint256 merchantShare = o.amount - fee - o.riderFee;
        payees[o.merchant].delivered++;
        payees[o.rider].delivered++;
        token.safeTransfer(o.merchant, merchantShare);
        if (o.riderFee > 0) token.safeTransfer(o.rider, o.riderFee);
        if (fee > 0) token.safeTransfer(treasury, fee);
        emit Delivered(orderId, merchantShare, o.riderFee, fee);
        return true;
    }

    /// @notice The buyer reopens a locked order with a fresh code.
    function unlock(bytes32 orderId, bytes32 newCodeHash) external {
        Order storage o = orders[orderId];
        if (o.status != Status.Locked) revert BadStatus(o.status);
        if (msg.sender != o.buyer) revert NotAllowed();
        o.codeHash = newCodeHash;
        o.wrongTries = 0;
        o.status = Status.Assigned;
        emit OrderUnlocked(orderId);
    }

    function codeHashOf(bytes32 orderId, bytes32 code) public pure returns (bytes32) {
        return keccak256(abi.encode(orderId, code));
    }

    // ---------------------------------------------------------------- refunds

    /// @notice Refund the buyer. Allowed for the merchant at any time before delivery, and for
    ///         anyone once the deadline has passed. There is no way to refund to any other address.
    function refund(bytes32 orderId) external {
        Order storage o = orders[orderId];
        if (msg.sender != o.merchant && block.timestamp <= o.deadline) revert TooEarly();
        _refund(orderId, o);
    }

    /// @notice The merchant's ops agent refunds inside its caps. Over a cap, nothing moves: the order is
    ///         flagged for the merchant's approval instead.
    /// @return refunded false when the refund now waits for the merchant.
    function agentRefund(bytes32 orderId) external returns (bool refunded) {
        Order storage o = orders[orderId];
        Agent storage a = agents[msg.sender];
        if (a.role != Role.Ops || a.owner != o.merchant) revert NotAllowed();
        if (block.timestamp > a.expiry) revert AgentExpired();
        if (o.amount > a.perCallCap || _spentAfter(a, o.amount) > a.periodCap) {
            o.needsApproval = true;
            emit ApprovalNeeded(orderId, msg.sender, o.amount);
            return false;
        }
        _charge(a, o.amount);
        _refund(orderId, o);
        return true;
    }

    function _refund(bytes32 orderId, Order storage o) private {
        if (o.status != Status.Paid && o.status != Status.Assigned && o.status != Status.Locked) {
            revert BadStatus(o.status);
        }
        o.status = Status.Refunded;
        o.needsApproval = false;
        payees[o.merchant].refunded++;
        token.safeTransfer(o.buyer, o.amount);
        emit Refunded(orderId, o.buyer, o.amount, msg.sender);
    }

    // ---------------------------------------------------------------- agents

    /// @notice Give `agent` a scoped key. Buyers create Shopper agents (with a merchant allow-list),
    ///         merchants create Ops and Dispatch agents. Calling again replaces the scope.
    function setAgent(
        address agent,
        Role role,
        uint96 perCallCap,
        uint96 periodCap,
        uint32 period,
        uint64 expiry,
        address[] calldata allowedMerchants
    ) external {
        if (agent == address(0) || role == Role.None || period == 0) revert BadOrder();
        address current = agents[agent].owner;
        if (current != address(0) && current != msg.sender) revert NotAllowed();
        agents[agent] = Agent({
            owner: msg.sender,
            role: role,
            perCallCap: perCallCap,
            periodCap: periodCap,
            period: period,
            expiry: expiry,
            periodStart: uint64(block.timestamp),
            spent: 0
        });
        for (uint256 i; i < allowedMerchants.length; i++) {
            shopperMerchants[agent][msg.sender][allowedMerchants[i]] = true;
        }
        emit AgentSet(agent, msg.sender, role, perCallCap, periodCap, expiry);
    }

    /// @notice Instant revoke. The agent's next call fails.
    function revokeAgent(address agent) external {
        if (agents[agent].owner != msg.sender) revert NotAllowed();
        delete agents[agent];
        emit AgentRevoked(agent, msg.sender);
    }

    function setShopperMerchant(address agent, address merchant, bool allowed) external {
        if (agents[agent].owner != msg.sender) revert NotAllowed();
        shopperMerchants[agent][msg.sender][merchant] = allowed;
    }

    /// @notice How much the agent may still spend in its current period.
    function agentRemaining(address agent) external view returns (uint256) {
        Agent storage a = agents[agent];
        uint256 spent = block.timestamp >= a.periodStart + a.period ? 0 : a.spent;
        return spent >= a.periodCap ? 0 : a.periodCap - spent;
    }

    function _agent(Role role, uint256 amount) private returns (Agent storage a) {
        a = agents[msg.sender];
        if (a.role != role) revert NotAllowed();
        if (block.timestamp > a.expiry) revert AgentExpired();
        if (amount > a.perCallCap) revert OverCallCap();
        if (_spentAfter(a, amount) > a.periodCap) revert OverPeriodCap();
        _charge(a, amount);
    }

    function _spentAfter(Agent storage a, uint256 amount) private view returns (uint256) {
        return (block.timestamp >= a.periodStart + a.period ? 0 : a.spent) + amount;
    }

    function _charge(Agent storage a, uint256 amount) private {
        if (block.timestamp >= a.periodStart + a.period) {
            a.periodStart = uint64(block.timestamp);
            a.spent = 0;
        }
        a.spent += uint96(amount);
    }

    // ---------------------------------------------------------------- confirmation of payee

    /// @notice Set your display name. Changing it clears verification, so buyers see a warning.
    function setPayeeName(string calldata name) external {
        Payee storage p = payees[msg.sender];
        p.name = name;
        p.verified = false;
        p.nameSetAt = uint64(block.timestamp);
        emit PayeeNameSet(msg.sender, name);
    }

    /// @notice The platform confirms a payee's name after its own checks.
    function verifyPayee(address account) external {
        if (msg.sender != owner) revert NotAllowed();
        payees[account].verified = true;
        emit PayeeVerified(account);
    }

    // ---------------------------------------------------------------- internals

    function _open(
        bytes32 orderId,
        address buyer,
        address merchant,
        uint256 amount,
        uint64 deadline,
        bytes32 codeHash,
        address agent
    ) private {
        if (amount == 0) revert ZeroAmount();
        if (merchant == address(0) || buyer == address(0)) revert ZeroAddress();
        if (amount > type(uint96).max || deadline <= block.timestamp || codeHash == bytes32(0)) {
            revert BadOrder();
        }
        if (orders[orderId].status != Status.None) revert BadOrder();
        orders[orderId] = Order({
            buyer: buyer,
            merchant: merchant,
            rider: address(0),
            amount: uint96(amount),
            riderFee: 0,
            deadline: deadline,
            status: Status.Paid,
            wrongTries: 0,
            needsApproval: false,
            codeHash: codeHash
        });
        emit OrderPaid(orderId, buyer, merchant, amount, agent);
    }

    function _fee(uint256 amount) private pure returns (uint256) {
        return amount * FEE_BPS / 10_000;
    }
}
