// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;


contract Wallet{
    mapping(address => uint256) public balances;
    uint256 public  contSum;
    address public admin;
    event Deposit(address indexed owner , uint256 amount);
    event Withdraw(address indexed owner , uint256 amount);
    event Transfer(address indexed owner , address indexed to , uint256 amount);
    error MoneyNotEnough();
    error GetMoneyError();

    constructor(){
        admin = msg.sender;
    }

    modifier onlyOwner(){
        require(admin == msg.sender , "not admin");
        _;
    }

    function deposit() public payable{
        if(msg.value <=0){
            revert MoneyNotEnough();
        }
        balances[msg.sender] += msg.value;
        emit Deposit(msg.sender , msg.value);
    }

    function withdraw(uint256 amount) public {
        if(balances[msg.sender] < amount){
            revert MoneyNotEnough();
        }
        balances[msg.sender] -= amount;
        (bool success ,) = payable(msg.sender).call{value:amount}("");
        require(success , "Withdraw error");
        emit Withdraw(msg.sender , amount);
    }

    function transfer(address to , uint256 amount) public {
         if(balances[msg.sender] < amount){
            revert MoneyNotEnough();
        }

        balances[msg.sender] -= amount;
        balances[to] += amount;
        emit Transfer(msg.sender , to , amount);
    }

    function getContBalance() public onlyOwner {
        contSum  = address(this).balance;
    }

    fallback() external {
        revert("cannot found function");
    }

    receive() external payable{
        balances[msg.sender] += msg.value;
        emit Deposit(msg.sender , msg.value);
    }
} 