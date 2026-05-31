// SPDX-License-Identifier: MIK
pragma solidity ^0.8.13;

import {Script} from "forge-std/Script.sol";
import {Wallet} from "../src/Wallet.sol";

contract WalletScript is Script {
    Wallet public wallet;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        wallet = new Wallet();

        vm.stopBroadcast();
    }
}
