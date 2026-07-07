import { useEffect, useState } from 'react'
import axios from 'axios'
import { Input, Spinner } from '@heroui/react'
import CoinTable from './components/CoinTable'

const COINGECKO_MARKETS_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h'

function App() {
  const [coins, setCoins] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCryptoData = async () => {
      try {
        const response = await axios.get(COINGECKO_MARKETS_URL)
        setCoins(response.data)
        setError(null)
      } catch (err) {
        console.error('Error fetching data from CoinGecko API', err)
        setError('Unable to load market data. Please try again shortly.')
      } finally {
        setLoading(false)
      }
    }

    fetchCryptoData()
    const interval = setInterval(fetchCryptoData, 60000) // Refresh every 60s
    return () => clearInterval(interval)
  }, [])

  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="bg-gray-900 text-white min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Crypto Tracker</h1>

      <div className="flex justify-center mb-6">
        <Input
          type="text"
          placeholder="Search for a coin..."
          value={search}
          onValueChange={setSearch}
          variant="bordered"
          radius="md"
          classNames={{
            base: 'max-w-md',
            inputWrapper: 'bg-gray-800 border-gray-700',
            input: 'text-white',
          }}
        />
      </div>

      {error && (
        <p className="text-center text-red-500 mb-6">{error}</p>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner label="Loading market data..." color="secondary" />
        </div>
      ) : (
        <CoinTable coins={filteredCoins} />
      )}
    </div>
  )
}

export default App
