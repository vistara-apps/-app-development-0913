import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { TrendingUp, TrendingDown, Minus, ArrowUp, ArrowDown, Info, Search, Filter } from 'lucide-react'
import { useState } from 'react'
import Button from './Button'

const tableVariants = cva(
  'w-full divide-y divide-border bg-surface rounded-lg shadow-card overflow-hidden',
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
  const [searchTerm, setSearchTerm] = useState('')
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  
  const renderTrendIcon = (current, previous) => {
    if (!previous) return <Minus className="h-4 w-4 text-gray-400" aria-hidden="true" />
    if (current < previous) return <TrendingUp className="h-4 w-4 text-green-500" aria-hidden="true" />
    if (current > previous) return <TrendingDown className="h-4 w-4 text-red-500" aria-hidden="true" />
    return <Minus className="h-4 w-4 text-gray-400" aria-hidden="true" />
  }

  const renderChange = (current, previous) => {
    if (!previous) return '-'
    const change = current - previous
    if (change === 0) return '0'
    const isPositive = change < 0 // Lower rank is better
    return (
      <span 
        className={isPositive ? 'text-green-600' : 'text-red-600'}
        aria-label={isPositive ? `Improved by ${-change} positions` : `Decreased by ${change} positions`}
      >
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

  const SortableHeader = ({ column, children, mobileLabel }) => (
    <th 
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-50"
      onClick={() => handleSort(column)}
      scope="col"
      aria-sort={
        sortColumn === column 
          ? sortDirection === 'asc' 
            ? 'ascending' 
            : 'descending' 
          : 'none'
      }
    >
      <div className="flex items-center space-x-1">
        <span className="hidden md:inline">{children}</span>
        <span className="md:hidden">{mobileLabel || children}</span>
        {sortColumn === column && (
          sortDirection === 'asc' ? <ArrowUp className="h-3 w-3" aria-hidden="true" /> : <ArrowDown className="h-3 w-3" aria-hidden="true" />
        )}
      </div>
    </th>
  )
  
  // Filter data based on search term
  const filteredData = data.filter(item => 
    item.keyword.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-4">
      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 mb-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm"
            placeholder="Search keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search keywords"
          />
        </div>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            size="sm"
            className="md:hidden"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            aria-expanded={showMobileFilters}
            aria-controls="mobile-filters"
            leftIcon={<Filter className="h-4 w-4" />}
          >
            Filters
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onSort && onSort('currentRank', 'asc')}
            aria-label="Sort by best ranking"
          >
            Best Ranking
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onSort && onSort('lastUpdated', 'desc')}
            aria-label="Sort by most recent"
          >
            Most Recent
          </Button>
        </div>
      </div>
      
      {/* Mobile Filters (only shown when toggled) */}
      {showMobileFilters && (
        <div id="mobile-filters" className="md:hidden bg-gray-50 p-4 rounded-md mb-4">
          <h3 className="text-sm font-medium mb-2">Sort By</h3>
          <div className="grid grid-cols-2 gap-2">
            <button 
              className={`text-sm p-2 rounded border ${sortColumn === 'keyword' ? 'bg-primary/10 border-primary' : 'border-border'}`}
              onClick={() => handleSort('keyword')}
            >
              Keyword {sortColumn === 'keyword' && (sortDirection === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              className={`text-sm p-2 rounded border ${sortColumn === 'currentRank' ? 'bg-primary/10 border-primary' : 'border-border'}`}
              onClick={() => handleSort('currentRank')}
            >
              Rank {sortColumn === 'currentRank' && (sortDirection === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              className={`text-sm p-2 rounded border ${sortColumn === 'previousRank' ? 'bg-primary/10 border-primary' : 'border-border'}`}
              onClick={() => handleSort('previousRank')}
            >
              Previous {sortColumn === 'previousRank' && (sortDirection === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              className={`text-sm p-2 rounded border ${sortColumn === 'lastUpdated' ? 'bg-primary/10 border-primary' : 'border-border'}`}
              onClick={() => handleSort('lastUpdated')}
            >
              Date {sortColumn === 'lastUpdated' && (sortDirection === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>
      )}
      
      {/* Responsive Table */}
      <div className="overflow-x-auto rounded-lg border border-border">
        <table 
          className={cn(tableVariants({ variant, className }))} 
          {...props}
          aria-label="Keyword rankings table"
        >
          <thead className="bg-gray-50">
            <tr>
              <SortableHeader column="keyword" mobileLabel="Keyword">Keyword</SortableHeader>
              <SortableHeader column="currentRank" mobileLabel="Rank">Current Rank</SortableHeader>
              <SortableHeader column="previousRank" mobileLabel="Prev">Previous Rank</SortableHeader>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell"
                scope="col"
              >
                Change
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                scope="col"
              >
                <span className="hidden sm:inline">Trend</span>
                <span className="sm:hidden">Chg</span>
              </th>
              <SortableHeader column="lastUpdated" mobileLabel="Date">Last Updated</SortableHeader>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  {data.length === 0 ? (
                    <>
                      <div className="flex justify-center mb-3">
                        <Info className="h-6 w-6 text-gray-400" aria-hidden="true" />
                      </div>
                      <p>No ranking data available. Add keywords to start tracking.</p>
                    </>
                  ) : (
                    <>No results match your search. Try a different keyword.</>
                  )}
                </td>
              </tr>
            ) : (
              filteredData.map((item, index) => (
                <tr 
                  key={item.rankId || index} 
                  className="hover:bg-gray-50 focus-within:bg-gray-50"
                  tabIndex="0"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{item.keyword}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-medium">
                      {item.currentRank ? `#${item.currentRank}` : 'Not ranked'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                    <div className="text-sm text-gray-500">
                      {item.previousRank ? `#${item.previousRank}` : '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                    <div className="text-sm font-medium">
                      {renderChange(item.currentRank, item.previousRank)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {renderTrendIcon(item.currentRank, item.previousRank)}
                      <span className="ml-2 sm:hidden text-sm font-medium">
                        {renderChange(item.currentRank, item.previousRank)}
                      </span>
                    </div>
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
      
      {/* Table Info */}
      <div className="text-xs text-gray-500 flex justify-between items-center">
        <div>
          Showing {filteredData.length} of {data.length} keywords
        </div>
        <div className="flex items-center">
          <button 
            className="p-1 text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary rounded"
            aria-label="Help with rankings"
          >
            <Info className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="ml-1">Rankings updated daily</span>
        </div>
      </div>
    </div>
  )
}

export default RankTrackerTable
