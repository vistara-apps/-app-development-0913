import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { TrendingUp, TrendingDown, Minus, ArrowUp, ArrowDown } from 'lucide-react'

const tableVariants = cva(
  'min-w-full divide-y divide-border bg-surface rounded-lg shadow-card overflow-hidden',
  {
    variants: {
      variant: {
        sorted: '',
        unsorted: '',
      },
    },
    defaultVariants: {
      variant: 'unsorted',
    },
  }
)

const RankTrackerTable = ({ 
  className, 
  variant = 'unsorted', 
  data = [], 
  onSort,
  sortColumn,
  sortDirection,
  ...props 
}) => {
  const renderTrendIcon = (current, previous) => {
    if (!previous) return <Minus className="h-4 w-4 text-gray-400" />
    if (current < previous) return <TrendingUp className="h-4 w-4 text-green-500" />
    if (current > previous) return <TrendingDown className="h-4 w-4 text-red-500" />
    return <Minus className="h-4 w-4 text-gray-400" />
  }

  const renderChange = (current, previous) => {
    if (!previous) return '-'
    const change = current - previous
    if (change === 0) return '0'
    const isPositive = change < 0 // Lower rank is better
    return (
      <span className={isPositive ? 'text-green-600' : 'text-red-600'}>
        {isPositive ? '+' : ''}{-change}
      </span>
    )
  }

  const handleSort = (column) => {
    if (onSort) {
      const direction = sortColumn === column && sortDirection === 'asc' ? 'desc' : 'asc'
      onSort(column, direction)
    }
  }

  const SortableHeader = ({ column, children }) => (
    <th 
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-50"
      onClick={() => handleSort(column)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortColumn === column && (
          sortDirection === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
        )}
      </div>
    </th>
  )

  return (
    <div className="overflow-hidden">
      <table className={cn(tableVariants({ variant, className }))} {...props}>
        <thead className="bg-gray-50">
          <tr>
            <SortableHeader column="keyword">Keyword</SortableHeader>
            <SortableHeader column="currentRank">Current Rank</SortableHeader>
            <SortableHeader column="previousRank">Previous Rank</SortableHeader>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Change
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Trend
            </th>
            <SortableHeader column="lastUpdated">Last Updated</SortableHeader>
          </tr>
        </thead>
        <tbody className="bg-surface divide-y divide-border">
          {data.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                No ranking data available. Add keywords to start tracking.
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={item.rankId || index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{item.keyword}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {item.currentRank ? `#${item.currentRank}` : 'Not ranked'}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {item.previousRank ? `#${item.previousRank}` : '-'}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium">
                    {renderChange(item.currentRank, item.previousRank)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {renderTrendIcon(item.currentRank, item.previousRank)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {item.lastUpdated ? new Date(item.lastUpdated).toLocaleDateString() : '-'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default RankTrackerTable