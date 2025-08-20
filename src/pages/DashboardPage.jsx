import { useAuth } from '../contexts/AuthContext'
import { useMicrosite } from '../contexts/MicrositeContext'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import MicrositePreview from '../components/ui/MicrositePreview'
import { Plus, BarChart3, Globe, Calendar } from 'lucide-react'
import { useEffect } from 'react'

const DashboardPage = () => {
  const { user } = useAuth()
  const { microsites, loading } = useMicrosite()

  // Mock data for demonstration
  useEffect(() => {
    // This would typically fetch user's microsites from an API
  }, [])

  const stats = [
    {
      label: 'Total Microsites',
      value: microsites.length,
      icon: <Globe className="h-5 w-5" />,
      color: 'text-primary'
    },
    {
      label: 'Deployed Sites',
      value: microsites.filter(site => site.deploymentUrl).length,
      icon: <BarChart3 className="h-5 w-5" />,
      color: 'text-green-500'
    },
    {
      label: 'This Month',
      value: microsites.filter(site => {
        const created = new Date(site.createdAt)
        const now = new Date()
        return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear()
      }).length,
      icon: <Calendar className="h-5 w-5" />,
      color: 'text-accent'
    }
  ]

  const getSubscriptionLimits = () => {
    switch (user?.subscriptionPlan) {
      case 'pro':
        return { maxSites: 5, current: microsites.length }
      case 'agency':
        return { maxSites: 20, current: microsites.length }
      default:
        return { maxSites: 1, current: microsites.length }
    }
  }

  const limits = getSubscriptionLimits()

  if (loading) {
    return (
      <div className="container py-12">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-heading mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back, {user?.email}. Manage your microsites and track their performance.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button asChild>
            <Link to="/create">
              <Plus className="mr-2 h-4 w-4" />
              Create New Microsite
            </Link>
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
              </div>
              <div className={stat.color}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Usage Limits */}
      <div className="bg-surface rounded-lg border border-border p-6 shadow-card mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Subscription Usage</h3>
          <Link to="/pricing" className="text-primary hover:underline text-sm">
            Upgrade Plan
          </Link>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Microsites ({limits.current}/{limits.maxSites})</span>
              <span>{Math.round((limits.current / limits.maxSites) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((limits.current / limits.maxSites) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Microsites Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Your Microsites</h2>
          {microsites.length > 0 && (
            <Link to="/ranking" className="text-primary hover:underline text-sm">
              View All Rankings →
            </Link>
          )}
        </div>

        {microsites.length === 0 ? (
          <div className="bg-surface rounded-lg border border-border p-12 text-center shadow-card">
            <Globe className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold mb-2">No microsites yet</h3>
            <p className="text-gray-600 mb-6">
              Create your first AI-powered microsite to get started with automated marketing.
            </p>
            <Button asChild>
              <Link to="/create">
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Microsite
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {microsites.map((microsite) => (
              <Link key={microsite.micrositeId} to={`/microsite/${microsite.micrositeId}`}>
                <MicrositePreview
                  microsite={microsite}
                  className="hover:shadow-modal transition-shadow cursor-pointer"
                />
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Button variant="outline" asChild>
            <Link to="/create">
              <Plus className="mr-2 h-4 w-4" />
              New Microsite
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/ranking">
              <BarChart3 className="mr-2 h-4 w-4" />
              View Rankings
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/pricing">
              Upgrade Plan
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage