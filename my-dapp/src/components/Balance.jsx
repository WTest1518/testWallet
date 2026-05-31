// src/components/Balance.jsx
import { useState } from 'react';
import { useAccount, useReadContract} from 'wagmi';
import { parseEther } from 'viem';
import { walletAbi } from '../contracts/walletAbi';
import { CONTRACT_ADDRESS } from '../contracts/contractAddress';
import { formatEther } from 'viem';

export function Balance() {
   const { address, isConnected } = useAccount();
   const { data: balance, isLoading, error } = useReadContract({
    address: CONTRACT_ADDRESS, // 替换为实际合约地址，注意不要有空格
    abi: walletAbi,
    chainId: 31337, // 明确指定 Anvil 的链ID
    functionName: 'balances',
    args: [address],
    // 如果 address 未连接或为空，可以禁用查询
    query: {
      enabled: isConnected && !!address,
    },
  });
    if (!isConnected) return <div>请先连接钱包</div>;
    if (isLoading) return <div>读取余额中...</div>;
    if (error) return <div>读取失败: {error.message}</div>;

    return (
        console.log('Balance component rendered with balance:', balance),
        <div className="balance-form">
        <p>你的余额: {balance ? formatEther(balance) : '0'} ETH</p>
        </div>
    );
        
}