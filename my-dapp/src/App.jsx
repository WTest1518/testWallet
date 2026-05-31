import { createConfig, http } from 'wagmi'
import { mainnet, sepolia ,foundry } from 'wagmi/chains'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {Balance} from './components/Balance'
import {DepositForm} from './components/DepositForm'
import {Connection} from './components/Connection'
import {WithdrawForm} from './components/WithdrawForm'
import { injected } from 'wagmi/connectors';
import './App.css'

const config = createConfig({
  chains: [mainnet, sepolia , foundry],
  connectors: [injected()],
  transports: {
    [mainnet.id]: http("http://localhost:8545"),
    [sepolia.id]: http("http://localhost:8545"),
    [foundry.id]: http("http://localhost:8545"),
  },
})

const queryClient = new QueryClient()

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <div className="App">
          <h1>💰 钱包 DApp</h1>
          <Connection />
          <Balance />
          <DepositForm />
          <WithdrawForm />
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App