import { useConnect } from 'wagmi';


export function Connection() {
    const { connect, connectors, error } = useConnect();
    
    console.log("connectors:", connectors);
    return (
        <div>
            <h3>连接钱包</h3>

            {connectors
            .filter(c => c.id === "injected") // 只显示 Injected Connector
            .map((connector) => (
                <button
                    key={connector.id}
                    onClick={() => connect({ connector })}
                   
                >
                    连接 {connector.name}
                </button>
            ))}

            {error && (
                <div>
                    错误：
                    {error.message}
                </div>
            )}
        </div>
    );
}