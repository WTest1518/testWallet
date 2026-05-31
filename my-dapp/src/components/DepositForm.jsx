import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { walletAbi } from '../contracts/walletAbi';
import { CONTRACT_ADDRESS } from '../contracts/contractAddress';

export function DepositForm() {
    const { address, isConnected } = useAccount();
    const [amount, setAmount] = useState('');

    const {
        data: hash,
        writeContract,
        isPending
    } = useWriteContract();

    const {
        isLoading: isConfirming,
        isSuccess: isConfirmed
    } = useWaitForTransactionReceipt({ hash });

    const handleDeposit = () => {
        if (!amount || parseFloat(amount) <= 0) {
            alert('请输入有效的金额');
            return;
        }
        writeContract({
            address: CONTRACT_ADDRESS,   // 使用导入的常量
            abi: walletAbi,
            functionName: 'deposit',
            args: [],
            value: parseEther(amount),
        });
    };

    if (!isConnected) {
        return <div>请先连接钱包</div>;
    }

    return (
        <div className="deposit-form">
            <h3>存款</h3>
            <div>
                <label>金额 (ETH)</label>
                <input
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="输入存款金额"
                    disabled={isPending || isConfirming}
                />
            </div>
            <button
                onClick={handleDeposit}
                disabled={isPending || isConfirming || !amount}
            >
                {isPending && '等待确认...'}
                {isConfirming && '交易处理中...'}
                {!isPending && !isConfirming && '存款'}
            </button>
            {isConfirmed && (
                <div className="success">
                    ✅ 存款成功！交易哈希: {hash?.slice(0, 6)}...{hash?.slice(-4)}
                </div>
            )}
        </div>
    );
}