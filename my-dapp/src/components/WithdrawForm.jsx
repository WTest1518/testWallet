// src/components/WithdrawForm.jsx
import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { walletAbi } from '../contracts/walletAbi';
import { CONTRACT_ADDRESS } from '../contracts/contractAddress';

export function WithdrawForm() {
    const { address, isConnected } = useAccount();
    const [amount, setAmount] = useState('');
    // 提款操作
    const {
        data: hash,
        writeContract,
        isPending
    } = useWriteContract();
    // 等待交易确认
    const {
        isLoading: isConfirming,
        isSuccess: isConfirmed
    } = useWaitForTransactionReceipt({ hash });
    const handleWithdraw = () => {
        if (!amount || parseFloat(amount) <= 0) {
            alert('请输入有效的金额');
            return;
        }
        writeContract({
            address: CONTRACT_ADDRESS, // ← 替换成实际部署的合约地址
            abi: walletAbi,
            functionName: 'withdraw',
            args: [parseEther(amount)], // ← 提款需要传入金额参数
        });
    };
    if (!isConnected) {
        return <div>请先连接钱包</div>;
    }
    return (
        <div className="withdraw-form">
            <h3>提款</h3>
            <div>
                <label>金额 (ETH)</label>
                <input
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="输入提款金额"
                    disabled={isPending || isConfirming}
                />
            </div>
            <button
                // onClick={handleWithdraw}
                onClick={() => {
                 console.log("提现按钮被点击了");
                 handleWithdraw();
                  console.log("事件处理了");
                 }
                }

                disabled={isPending || isConfirming || !amount}
            >
                {isPending && '等待确认...'}
                {isConfirming && '交易处理中...'}
                {!isPending && !isConfirming && '提款'}
            </button>
            {isConfirmed && (
                <div className="success">
                    提款成功!
                </div>
            )}
        </div>
    );
        
}