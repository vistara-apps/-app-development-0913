import { useParams, useNavigate } from 'react-router-dom'
import { useMicrosite } from '../contexts/MicrositeContext'
import { useState, useEffect } from 'react'
import Button from '../components/ui/Button'
import MicrositePreview from '../components/ui/MicrositePreview'
import { ArrowLeft, ExternalLink, Code, Download, BarChart3, Settings } from 'lucide-react'

const MicrositeDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { microsites, deployMicrosite, loading } = useMicrosite()
  const [microsite, setMicrosite] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    const foundMicrosite = microsites.find(site => site.micrositeId === id)
    setMicrosite(foundMicrosite)
  }, [id, microsites])

  const handleDeploy = async () => {
    if (!microsite) return
    try {
      await deployMicrosite(microsite.micrositeId)
      // Refresh microsite data
      const updatedMicrosite = microsites.find(site => site.micrositeId === id)
      setMicrosite(updatedMicrosite)
    } catch (error) {
      console.error('Deployment failed:', error)
    }
  }

  const handleDownloadCode = () => {
    // This would generate and download the Next.js project files
    alert('Code download feature would be implemented here')
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'content', label: 'Content', icon: <Code className="h-4 w-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
  ]

  if (!microsite) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Microsite not found</h1>
          <Button onClick={() => navigate('/dashboard')}>
            Return to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => navigate('/dashboard')}
          className="mr-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        <div className="flex-1">
          <h1 className="text-heading mb-2">{microsite.topic}</h1>
          <p className="text-gray-600">
            Created {new Date(microsite.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          {microsite.deploymentUrl && (
            <Button
              variant="outline"
              onClick={() => window.open(microsite.deploymentUrl, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View Live Site
            </Button>
          )}
          <Button variant="outline" onClick={handleDownloadCode}>
            <Download className="h-4 w-4 mr-2" />
            Download Code
          </Button>
        </div>
      </div>

      {/* Status Banner */}
      {!microsite.deploymentUrl && microsite.generatedContent && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-yellow-800">Ready to Deploy</h3>
              <p className="text-yellow-700 text-sm">
                Your microsite content is generated and ready to go live.
              </p>
            </div>
            <Button onClick={handleDeploy} disabled={loading}>
              {loading ? 'Deploying...' : 'Deploy Now'}
            </Button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-border mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <MicrositePreview 
            microsite={microsite}
            onDeploy={!microsite.deploymentUrl ? handleDeploy : undefined}
          />

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
              <h3 className="text-lg font-semibold mb-4">Site Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-500">Topic:</span>
                  <p className="text-gray-900">{microsite.topic}</p>
                </div>
                {microsite.competitorUrl && (
                  <div>
                    <span className="text-sm font-medium text-gray-500">Competitor URL:</span>
                    <p className="text-gray-900">
                      <a 
                        href={microsite.competitorUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {microsite.competitorUrl}
                      </a>
                    </p>
                  </div>
                )}
                <div>
                  <span className="text-sm font-medium text-gray-500">Status:</span>
                  <p className="text-gray-900">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      microsite.deploymentUrl 
                        ? 'bg-green-100 text-green-800' 
                        : microsite.generatedContent
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {microsite.deploymentUrl 
                        ? 'Deployed' 
                        : microsite.generatedContent
                        ? 'Ready to Deploy'
                        : 'Draft'
                      }
                    </span>
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Last Updated:</span>
                  <p className="text-gray-900">{new Date(microsite.updatedAt).toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {microsite.deploymentUrl ? (
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => window.open(microsite.deploymentUrl, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Visit Live Site
                  </Button>
                ) : microsite.generatedContent ? (
                  <Button 
                    className="w-full justify-start"
                    onClick={handleDeploy}
                    disabled={loading}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {loading ? 'Deploying...' : 'Deploy Site'}
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full justify-start" disabled>
                    <Code className="h-4 w-4 mr-2" />
                    Generate Content First
                  </Button>
                )}
                
                <Button variant="outline" className="w-full justify-start" onClick={handleDownloadCode}>
                  <Download className="h-4 w-4 mr-2" />
                  Download Source Code
                </Button>
                
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={`/ranking?site=${microsite.micrositeId}`}>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Rankings
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'content' && (
        <div className="space-y-6">
          {microsite.generatedContent ? (
            <div className="space-y-6">
              <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-4">Homepage Content</h3>
                <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                  <pre>{microsite.generatedContent.homepage}</pre>
                </div>
              </div>

              <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-4">About Page Content</h3>
                <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                  <pre>{microsite.generatedContent.about}</pre>
                </div>
              </div>

              <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-4">Contact Page Content</h3>
                <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                  <pre>{microsite.generatedContent.contact}</pre>
                </div>
              </div>

              {microsite.generatedContent.pages && (
                <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
                  <h3 className="text-lg font-semibold mb-4">Additional Pages</h3>
                  <div className="space-y-4">
                    {microsite.generatedContent.pages.map((page, index) => (
                      <div key={index}>
                        <h4 className="font-medium mb-2">{page.title}</h4>
                        <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                          <pre>{page.content}</pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-surface rounded-lg border border-border p-12 text-center shadow-card">
              <Code className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-semibold mb-2">No Content Generated</h3>
              <p className="text-gray-600 mb-6">
                Content generation is in progress or hasn't started yet.
              </p>
              <Button onClick={() => navigate('/create')}>
                Generate Content
              </Button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
            <h3 className="text-lg font-semibold mb-4">Microsite Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Site Title
                </label>
                <input
                  type="text"
                  defaultValue={microsite.topic}
                  className="w-full px-3 py-2 border border-border rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Custom Domain
                </label>
                <input
                  type="text"
                  placeholder="your-domain.com"
                  className="w-full px-3 py-2 border border-border rounded-md"
                />
              </div>
              <Button>Save Changes</Button>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-800 mb-4">Danger Zone</h3>
            <p className="text-red-700 mb-4">
              Once you delete a microsite, there is no going back. Please be certain.
            </p>
            <Button variant="destructive">Delete Microsite</Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MicrositeDetailPage