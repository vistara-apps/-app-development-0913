import { useState, useEffect } from 'react'
import { useMicrosite } from '../contexts/MicrositeContext'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import InputField from '../components/ui/InputField'
import RankTrackerTable from '../components/ui/RankTrackerTable'
import { Plus, Search, Filter, Download, RefreshCw, TrendingUp } from 'lucide-react'

const RankTrackingPage = () => {
  const { user } = useAuth()
  const { microsites } = useMicrosite()
  const [selectedSite, setSelectedSite] = useState('all')
  const [searchKeyword, setSearchKeyword] = useState('')
  const [sortColumn, setSortColumn] = useState('keyword')
  const [sortDirection, setSortDirection] = useState('asc')
  const [rankData, setRankData] = useState([])
  const [loading, setLoading] = useState(false)
  const [showAddKeyword, setShowAddKeyword] = useState(false)
  const [newKeyword, setNewKeyword] = useState('')

  // Mock rank data for demonstration
  useEffect(() => {
    const mockRankData = [
      {
        rankId: 'rank-1',
        micrositeId: 'microsite-1',
        keyword: 'ai productivity tools',
        currentRank: 15,
        previousRank: 18,
        lastUpdated: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      },
      {
        rankId: 'rank-2',
        micrositeId: 'microsite-1',
        keyword: 'automation software',
        currentRank: 23,
        previousRank: 20,
        lastUpdated: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        rankId: 'rank-3',
        micrositeId: 'microsite-1',
        keyword: 'productivity app',
        currentRank: 8,
        previousRank: 12,
        lastUpdated: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        rankId: 'rank-4',
        micrositeId: 'microsite-1',
        keyword: 'task management',
        currentRank: null,
        previousRank: null,
        lastUpdated: null,
      },
    ]
    setRankData(mockRankData)
  }, [])

  const filteredData = rankData
    .filter(item => {
      if (selectedSite !== 'all' && item.micrositeId !== selectedSite) return false
      if (searchKeyword && !item.keyword.toLowerCase().includes(searchKeyword.toLowerCase())) return false
      return true
    })
    .sort((a, b) => {
      const aValue = a[sortColumn] || ''
      const bValue = b[sortColumn] || ''
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

  const handleSort = (column, direction) => {
    setSortColumn(column)
    setSortDirection(direction)
  }

  const handleAddKeyword = (e) => {
    e.preventDefault()
    if (!newKeyword.trim()) return

    const newRankItem = {
      rankId: `rank-${Date.now()}`,
      micrositeId: selectedSite === 'all' ? microsites[0]?.micrositeId : selectedSite,
      keyword: newKeyword.trim(),
      currentRank: null,
      previousRank: null,
      lastUpdated: null,
    }

    setRankData(prev => [...prev, newRankItem])
    setNewKeyword('')
    setShowAddKeyword(false)
  }

  const handleRefreshRankings = async () => {
    setLoading(true)
    // Simulate API call to refresh rankings
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Update rankings with mock data
    setRankData(prev => prev.map(item => ({
      ...item,
      previousRank: item.currentRank,
      currentRank: item.currentRank ? Math.max(1, item.currentRank + Math.floor(Math.random() * 10 - 5)) : Math.floor(Math.random() * 50) + 1,
      lastUpdated: new Date().toISOString()
    })))
    
    setLoading(false)
  }

  const stats = [
    {
      label: 'Total Keywords',
      value: rankData.length,
      change: '+2 this week',
      color: 'text-primary'
    },
    {
      label: 'Average Position',
      value: Math.round(rankData.filter(r => r.currentRank).reduce((acc, r) => acc + r.currentRank, 0) / rankData.filter(r => r.currentRank).length) || 0,
      change: '+3 positions',
      color: 'text-green-500'
    },
    {
      label: 'Top 10 Rankings',
      value: rankData.filter(r => r.currentRank && r.currentRank <= 10).length,
      change: '+1 this week',
      color: 'text-accent'
    }
  ]

  return (
    <div className="container py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-heading mb-2">Rank Tracking</h1>
          <p className="text-gray-600">
            Monitor your microsite performance and keyword rankings across search engines.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={handleRefreshRankings}
            disabled={loading}
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Refreshing...' : 'Refresh Rankings'}
          </Button>
          <Button onClick={() => setShowAddKeyword(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Keyword
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-lg border border-border p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change}</p>
              </div>
              <div className={stat.color}>
                <TrendingUp className="h-8 w-8" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-lg border border-border p-6 shadow-card mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <InputField
              placeholder="Search keywords..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <div className="sm:w-64">
            <select
              value={selectedSite}
              onChange={(e) => setSelectedSite(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-surface"
            >
              <option value="all">All Microsites</option>
              {microsites.map((site) => (
                <option key={site.micrositeId} value={site.micrositeId}>
                  {site.topic}
                </option>
              ))}
            </select>
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Add Keyword Modal */}
      {showAddKeyword && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md mx-4 shadow-modal">
            <h3 className="text-lg font-semibold mb-4">Add New Keyword</h3>
            <form onSubmit={handleAddKeyword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Keyword
                </label>
                <InputField
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  placeholder="Enter keyword to track..."
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Microsite
                </label>
                <select
                  value={selectedSite === 'all' ? microsites[0]?.micrositeId || '' : selectedSite}
                  onChange={(e) => setSelectedSite(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-surface"
                >
                  {microsites.map((site) => (
                    <option key={site.micrositeId} value={site.micrositeId}>
                      {site.topic}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddKeyword(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Add Keyword</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Rankings Table */}
      <div className="bg-surface rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-lg font-semibold">Keyword Rankings</h3>
        </div>
        <RankTrackerTable
          data={filteredData}
          variant="sorted"
          onSort={handleSort}
          sortColumn={sortColumn}
          sortDirection={sortDirection}
        />
      </div>

      {/* Empty State */}
      {rankData.length === 0 && (
        <div className="bg-surface rounded-lg border border-border p-12 text-center shadow-card">
          <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-semibold mb-2">No keywords being tracked</h3>
          <p className="text-gray-600 mb-6">
            Add keywords to start monitoring your microsite's search engine rankings.
          </p>
          <Button onClick={() => setShowAddKeyword(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Keyword
          </Button>
        </div>
      )}
    </div>
  )
}

export default RankTrackingPage