import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Avatar,
  Chip,
} from '@heroui/react'

function CoinTable({ coins }) {
  return (
    <div className="max-w-6xl mx-auto">
      <Table
        aria-label="Cryptocurrency market table"
        classNames={{
          wrapper: 'bg-gray-800 border border-gray-700',
          th: 'bg-gray-900 text-gray-400',
          td: 'text-white',
        }}
      >
        <TableHeader>
          <TableColumn>ASSET</TableColumn>
          <TableColumn>PRICE</TableColumn>
          <TableColumn>24H CHANGE</TableColumn>
          <TableColumn>MARKET CAP</TableColumn>
        </TableHeader>
        <TableBody emptyContent="No coins found">
          {coins.map((coin) => (
            <TableRow key={coin.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar src={coin.image} alt={coin.name} size="sm" />
                  <span className="font-semibold">{coin.name}</span>
                  <span className="text-gray-500 uppercase text-sm">
                    {coin.symbol}
                  </span>
                </div>
              </TableCell>
              <TableCell>${coin.current_price?.toLocaleString()}</TableCell>
              <TableCell>
                <Chip
                  size="sm"
                  variant="flat"
                  color={
                    coin.price_change_percentage_24h < 0 ? 'danger' : 'success'
                  }
                >
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </Chip>
              </TableCell>
              <TableCell>${coin.market_cap?.toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default CoinTable
