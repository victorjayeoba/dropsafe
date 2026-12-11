// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {DropSafe} from "../src/DropSafe.sol";
import {MockUSD8} from "../src/mocks/MockUSD8.sol";

/// @notice Deploys DropSafe.
///   - Aevum testnet and `make fork`: uses the real tUSD8.
///   - `make anvil` (chain 31337) only: deploys MockUSD8 first and mints 1,000 to the deployer.
///   - Anywhere else it stops, rather than deploy a token anyone can mint.
///   TREASURY (optional env) receives the 1% platform fee; defaults to the deployer. anvil's public
///   accounts are refused as treasury outside local chains: anyone could take that money.
contract Deploy is Script {
    address constant AEVUM_TUSD8 = 0x456569838f1d43009A91ebA4263147Afd7233483;
    uint256 constant ANVIL_CHAIN = 31337;
    uint256 constant FORK_CHAIN = 440050;
    string constant ANVIL_MNEMONIC = "test test test test test test test test test test test junk";

    function run() external returns (DropSafe dropSafe, address token) {
        vm.startBroadcast();
        (, address deployer,) = vm.readCallers();
        address treasury = vm.envOr("TREASURY", deployer);
        bool local = block.chainid == ANVIL_CHAIN || block.chainid == FORK_CHAIN;
        require(
            local || !isAnvilAccount(treasury), "TREASURY is a public anvil account. Use your own address."
        );

        if (AEVUM_TUSD8.code.length > 0) {
            token = AEVUM_TUSD8;
        } else {
            require(
                block.chainid == ANVIL_CHAIN,
                "tUSD8 not found on this chain. Check the RPC (Aevum testnet is 44005)."
            );
            MockUSD8 mock = new MockUSD8();
            mock.mint(deployer, 1_000e6);
            token = address(mock);
        }
        dropSafe = new DropSafe(IERC20(token), treasury);
        vm.stopBroadcast();

        console.log("chainId  ", block.chainid);
        console.log("token    ", token);
        console.log("treasury ", treasury);
        console.log("DropSafe ", address(dropSafe));
    }

    function isAnvilAccount(address a) internal pure returns (bool) {
        for (uint32 i = 0; i < 10; i++) {
            if (vm.addr(vm.deriveKey(ANVIL_MNEMONIC, i)) == a) return true;
        }
        return false;
    }
}
