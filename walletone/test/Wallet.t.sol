// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {Wallet} from "../src/Wallet.sol";

contract BadReceiver {
    // 故意不写 receive()，不能接收 ETH
}


contract WalletTest is Test {
    Wallet public wallet;
    address public admin;
    address public user1;
    address public user2;
    event Deposit(address indexed owner , uint256 amount);
    event Withdraw(address indexed owner , uint256 amount);
    event Transfer(address indexed owner , address indexed to , uint256 amount);

    function setUp() public {
        wallet = new Wallet();
        user1 = address(0x1);
        user2 = address(0x2);
        vm.deal(user1 , 100 ether);
        vm.deal(user2 , 100 ether);
        admin = wallet.admin();
    }

    function test_Deposit_Success() public {
        vm.expectEmit(true , false , false , true);
        emit Deposit(user1 , 10 ether);
        vm.prank(user1);
        wallet.deposit{value:10 ether}();
        assertEq(wallet.balances(user1) , 10 ether);
    }

    function test_Deposit_Fail() public {
        //错误逻辑
        vm.expectRevert(abi.encodeWithSignature("MoneyNotEnough()"));
        vm.prank(user1);
        wallet.deposit{value: 0 ether}();

    }


    function test_Withdraw_Success() public {
        vm.prank(user1);
        wallet.deposit{value:50 ether}();
        vm.prank(user2);
        wallet.deposit{value:50 ether}();
        vm.expectEmit(true , false , false , true);
        emit Withdraw(user1 , 4 ether);
        vm.prank(user1);
        wallet.withdraw(4 ether);
        assertEq(wallet.balances(user1) , 46 ether);
        vm.expectEmit(true , false , false , true);
        emit Withdraw(user2 , 10 ether);
        vm.prank(user2);
        wallet.withdraw(10 ether);
        assertEq(wallet.balances(user2) , 40 ether);

       

    }



    function test_Withdraw_Fail() public {
        //错误逻辑
        vm.prank(user1);
        vm.expectRevert(abi.encodeWithSignature("MoneyNotEnough()"));
        wallet.withdraw(100 ether);

    }

    function test_Withdraw_False() public {
        address bad = address(new BadReceiver());
        // 直接修改 wallet 合约中的 balances[bad] 为 100 ether
        // 需要知道 balances mapping 的存储位置
        bytes32 slot = keccak256(abi.encode(address(bad), uint256(0))); // 假设 balances 在 slot 1
        vm.store(address(wallet), slot, bytes32(uint256(100 ether)));
    
        vm.prank(address(bad));
        vm.expectRevert("Withdraw error");
        wallet.withdraw(100 ether);

    }

    function test_Transfer_Success() public {
        vm.prank(user1);
        wallet.deposit{value:50 ether}();
        vm.prank(user2);
        wallet.deposit{value:50 ether}();
        vm.expectEmit(true , true , false ,true);
        emit Transfer(user1 , user2 , 20 ether);
        vm.startPrank(user1);
        wallet.transfer(user2, 20 ether);
        vm.stopPrank();
        assertEq(wallet.balances(user1) , 30 ether);
        assertEq(wallet.balances(user2) , 70 ether);
    }
     function test_Transfer_Fail() public {
        //错误逻辑
        vm.expectRevert(abi.encodeWithSignature("MoneyNotEnough()"));
        vm.prank(user1);
        wallet.transfer(user2 , 100 ether);
    }

    function test_GetContBalance_Admin() public {
        vm.prank(user1);
        wallet.deposit{value:50 ether}();
        vm.prank(user2);
        wallet.deposit{value:50 ether}();
        vm.prank(admin);
        wallet.getContBalance();
        assertEq(wallet.contSum() , 100 ether);
    }

    function test_GetContBalance_NotAdmin() public {
        vm.expectRevert("not admin");
        vm.prank(user1);
        wallet.getContBalance();
    }
    
    function test_Fallback() public {
        vm.prank(user1);
        (bool success , ) = address(wallet).call(abi.encodeWithSignature("xxx()"));
        assertFalse(success);
        //assertEq(returnData , abi.encodeWithSignature("Error(string)" ,"cannot found function""));

    }

    function test_Receive() public {
        vm.prank(user2);
        (bool success ,  bytes memory returnData) = address(wallet).call{value : 20 ether}("");
        assertTrue(success);
        assertEq(wallet.balances(user2) , 20 ether);


    }
     


    
}
