import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { Loader2, ExternalLink, Code } from 'lucide-react'
import Button from './Button'

const previewVariants = cva(
  'border border-border rounded-lg bg-surface shadow-card',
  {
    variants: {
      variant: {
        loading: 'animate-pulse',
        preview: '',
        error: 'border-red-200 bg-red-50',
      },
    },
    defaultVariants: {
      variant: 'preview',
    },
  }
)

const MicrositePreview = ({ 
  className, 
  variant = 'preview', 
  microsite, 
  onDeploy,
  onViewCode,
  ...props 
}) => {
  if (variant === 'loading') {
    return (
      <div className={cn(previewVariants({ variant, className }))} {...props}>
        <div className="p-6 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <h3 className="text-lg font-semibold mb-2">Generating your microsite...</h3>
          <p className="text-gray-600">AI is creating content and structure for your site.</p>
        </div>
      </div>
    )
  }

  if (variant === 'error') {
    return (
      <div className={cn(previewVariants({ variant, className }))} {...props}>
        <div className="p-6 text-center">
          <div className="text-red-500 mb-4">
            <Code className="h-8 w-8 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-red-700">Generation Failed</h3>
          <p className="text-red-600">There was an error generating your microsite. Please try again.</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(previewVariants({ variant, className }))} {...props}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">{microsite?.topic || 'Untitled Microsite'}</h3>
            <p className="text-sm text-gray-600">
              Created {microsite?.createdAt ? new Date(microsite.createdAt).toLocaleDateString() : 'Recently'}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {microsite?.deploymentUrl && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(microsite.deploymentUrl, '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                View Live
              </Button>
            )}
            {onViewCode && (
              <Button size="sm" variant="outline" onClick={onViewCode}>
                <Code className="h-4 w-4 mr-1" />
                View Code
              </Button>
            )}
          </div>
        </div>

        {microsite?.generatedContent && (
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

        {microsite?.competitorUrl && (
          <div className="text-sm text-gray-600 mb-4">
            <span className="font-medium">Based on:</span>{' '}
            <a 
              href={microsite.competitorUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              {microsite.competitorUrl}
            </a>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
              microsite?.deploymentUrl 
                ? 'bg-green-100 text-green-800' 
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {microsite?.deploymentUrl ? 'Deployed' : 'Draft'}
            </span>
          </div>
          
          {!microsite?.deploymentUrl && microsite?.generatedContent && onDeploy && (
            <Button size="sm" onClick={onDeploy}>
              Deploy Now
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default MicrositePreview