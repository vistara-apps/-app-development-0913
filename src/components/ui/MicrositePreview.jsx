import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { Loader2, ExternalLink, Code, Calendar, Globe, BarChart3, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react'
import Button from './Button'
import { useState } from 'react'

const previewVariants = cva(
  'border border-border rounded-lg bg-surface shadow-card transition-all duration-200 hover:shadow-lg',
  {
    variants: {
      variant: {
        loading: 'animate-pulse',
        preview: '',
        error: 'border-red-200 bg-red-50',
        expanded: 'shadow-xl',
      },
    },
    defaultVariants: {
      variant: 'preview',
    },
  }
)

const StatusBadge = ({ isDeployed }) => (
  <span 
    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
      isDeployed 
        ? 'bg-green-100 text-green-800' 
        : 'bg-yellow-100 text-yellow-800'
    }`}
    aria-label={isDeployed ? 'Deployed status' : 'Draft status'}
  >
    <span className={`mr-1.5 h-2 w-2 rounded-full ${isDeployed ? 'bg-green-600' : 'bg-yellow-600'}`} aria-hidden="true" />
    {isDeployed ? 'Deployed' : 'Draft'}
  </span>
)

const MicrositePreview = ({ 
  className, 
  variant = 'preview', 
  microsite, 
  onDeploy,
  onViewCode,
  ...props 
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  
  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  if (variant === 'loading') {
    return (
      <div 
        className={cn(previewVariants({ variant, className }))} 
        {...props}
        role="status"
        aria-label="Loading microsite preview"
      >
        <div className="p-6 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" aria-hidden="true" />
          <h3 className="text-lg font-semibold mb-2">Generating your microsite...</h3>
          <p className="text-gray-600">AI is creating content and structure for your site.</p>
        </div>
      </div>
    )
  }

  if (variant === 'error') {
    return (
      <div 
        className={cn(previewVariants({ variant, className }))} 
        {...props}
        role="alert"
        aria-live="assertive"
      >
        <div className="p-6 text-center">
          <div className="text-red-500 mb-4">
            <Code className="h-8 w-8 mx-auto" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-red-700">Generation Failed</h3>
          <p className="text-red-600">There was an error generating your microsite. Please try again.</p>
        </div>
      </div>
    )
  }

  const createdDate = microsite?.createdAt 
    ? new Date(microsite.createdAt).toLocaleDateString(undefined, { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      }) 
    : 'Recently'

  const isDeployed = !!microsite?.deploymentUrl

  return (
    <div 
      className={cn(previewVariants({ 
        variant: isExpanded ? 'expanded' : variant, 
        className 
      }))} 
      {...props}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">{microsite?.topic || 'Untitled Microsite'}</h3>
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              <span>Created {createdDate}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {microsite?.deploymentUrl && (
              <Button
                size="sm"
                variant="outline"
                leftIcon={<ExternalLink className="h-4 w-4" />}
                onClick={() => window.open(microsite.deploymentUrl, '_blank')}
                aria-label={`View live microsite for ${microsite.topic}`}
              >
                View Live
              </Button>
            )}
            {onViewCode && (
              <Button 
                size="sm" 
                variant="outline" 
                leftIcon={<Code className="h-4 w-4" />}
                onClick={onViewCode}
                aria-label="View source code"
              >
                View Code
              </Button>
            )}
          </div>
        </div>

        {/* Tabs - Only show when expanded */}
        {isExpanded && (
          <div className="mb-4 border-b border-border">
            <div className="flex space-x-4">
              <button
                className={`pb-2 text-sm font-medium ${
                  activeTab === 'overview' 
                    ? 'text-primary border-b-2 border-primary' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setActiveTab('overview')}
                aria-selected={activeTab === 'overview'}
                role="tab"
              >
                Overview
              </button>
              <button
                className={`pb-2 text-sm font-medium ${
                  activeTab === 'content' 
                    ? 'text-primary border-b-2 border-primary' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setActiveTab('content')}
                aria-selected={activeTab === 'content'}
                role="tab"
              >
                Content
              </button>
              <button
                className={`pb-2 text-sm font-medium ${
                  activeTab === 'analytics' 
                    ? 'text-primary border-b-2 border-primary' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setActiveTab('analytics')}
                aria-selected={activeTab === 'analytics'}
                role="tab"
              >
                Analytics
              </button>
            </div>
          </div>
        )}

        {/* Tab Content */}
        {isExpanded && activeTab === 'overview' && (
          <div className="mb-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="bg-gray-50 rounded-md p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Status</span>
                  <StatusBadge isDeployed={isDeployed} />
                </div>
              </div>
              <div className="bg-gray-50 rounded-md p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Pages</span>
                  <span className="text-sm font-medium">
                    {(microsite?.generatedContent?.pages?.length || 0) + 3}
                  </span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-md p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Keywords</span>
                  <span className="text-sm font-medium">
                    {microsite?.keywords?.length || 0}
                  </span>
                </div>
              </div>
            </div>
            
            {microsite?.competitorUrl && (
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <div className="flex items-start">
                  <Globe className="h-4 w-4 text-gray-500 mt-0.5 mr-2" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm font-medium mb-1">Competitor Analysis</h4>
                    <a 
                      href={microsite.competitorUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      {microsite.competitorUrl}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {isExpanded && activeTab === 'content' && (
          <div className="mb-4">
            <div className="bg-gray-50 rounded-md p-4">
              <h4 className="font-medium mb-3">Generated Pages</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-white rounded border border-border">
                  <span className="font-medium">Homepage</span>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded border border-border">
                  <span className="font-medium">About</span>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded border border-border">
                  <span className="font-medium">Contact</span>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>
                {microsite?.generatedContent?.pages?.map((page, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-white rounded border border-border">
                    <span className="font-medium">{page.title || `Custom Page ${index + 1}`}</span>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {isExpanded && activeTab === 'analytics' && (
          <div className="mb-4">
            <div className="bg-gray-50 rounded-md p-4 text-center">
              <BarChart3 className="h-8 w-8 mx-auto mb-2 text-gray-400" aria-hidden="true" />
              <h4 className="font-medium mb-1">Ranking Analytics</h4>
              <p className="text-sm text-gray-600 mb-3">
                {isDeployed 
                  ? 'View detailed ranking analytics for your microsite.' 
                  : 'Deploy your microsite to start tracking rankings.'}
              </p>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => window.location.href = `/ranking?microsite=${microsite?.micrositeId}`}
                disabled={!isDeployed}
              >
                View Rankings
              </Button>
            </div>
          </div>
        )}

        {/* Collapsed Content Preview */}
        {!isExpanded && microsite?.generatedContent && (
          <div className="bg-gray-50 rounded-md p-4 mb-4">
            <h4 className="font-medium mb-2">Generated Content Preview:</h4>
            <div className="text-sm text-gray-600 space-y-2">
              <div>• Homepage content</div>
              <div>• About page</div>
              <div>• Contact page</div>
              <div>• {microsite.generatedContent.pages?.length || 2} additional pages</div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <StatusBadge isDeployed={isDeployed} />
            
            <button 
              onClick={toggleExpand}
              className="text-primary hover:underline flex items-center text-xs"
              aria-expanded={isExpanded}
              aria-label={isExpanded ? "Show less details" : "Show more details"}
            >
              {isExpanded ? "Show less" : "Show more"}
              {isExpanded ? (
                <ChevronUp className="h-3 w-3 ml-1" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3 w-3 ml-1" aria-hidden="true" />
              )}
            </button>
          </div>
          
          {!isDeployed && microsite?.generatedContent && onDeploy && (
            <Button 
              size="sm" 
              onClick={onDeploy}
              aria-label="Deploy microsite now"
            >
              Deploy Now
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default MicrositePreview
