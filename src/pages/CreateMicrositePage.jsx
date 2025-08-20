import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMicrosite } from '../contexts/MicrositeContext'
import { useAuth } from '../contexts/AuthContext'
import { generateMicrositeContent } from '../lib/openai'
import InputField from '../components/ui/InputField'
import Button from '../components/ui/Button'
import MicrositePreview from '../components/ui/MicrositePreview'
import { Lightbulb, Globe, Zap, ArrowLeft } from 'lucide-react'

const CreateMicrositePage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { createMicrosite, generateContent, deployMicrosite, loading } = useMicrosite()
  
  const [formData, setFormData] = useState({
    topic: '',
    competitorUrl: '',
    template: 'modern'
  })
  const [step, setStep] = useState(1) // 1: Input, 2: Preview, 3: Deploy
  const [currentMicrosite, setCurrentMicrosite] = useState(null)
  const [generatedContent, setGeneratedContent] = useState(null)
  const [error, setError] = useState('')

  const templates = [
    { id: 'modern', name: 'Modern', description: 'Clean, minimalist design' },
    { id: 'startup', name: 'Startup', description: 'Bold, high-conversion layout' },
    { id: 'agency', name: 'Agency', description: 'Professional service-focused' },
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    setError('')

    if (!formData.topic.trim()) {
      setError('Please enter a topic for your microsite')
      return
    }

    // Check subscription limits
    const limits = getSubscriptionLimits()
    if (limits.current >= limits.maxSites) {
      setError(`You've reached your subscription limit of ${limits.maxSites} microsites. Please upgrade your plan.`)
      return
    }

    try {
      // Create microsite record
      const microsite = await createMicrosite(formData)
      setCurrentMicrosite(microsite)
      
      // Generate content with AI
      const content = await generateMicrositeContent(formData.topic, formData.competitorUrl)
      setGeneratedContent(content)
      
      // Update microsite with content
      await generateContent(microsite.micrositeId, formData.topic)
      
      setStep(2)
    } catch (err) {
      setError(err.message || 'Failed to create microsite. Please try again.')
    }
  }

  const handleDeploy = async () => {
    if (!currentMicrosite) return

    try {
      const deploymentUrl = await deployMicrosite(currentMicrosite.micrositeId)
      setStep(3)
      
      // Redirect to microsite detail page after deployment
      setTimeout(() => {
        navigate(`/microsite/${currentMicrosite.micrositeId}`)
      }, 2000)
    } catch (err) {
      setError('Failed to deploy microsite. Please try again.')
    }
  }

  const getSubscriptionLimits = () => {
    switch (user?.subscriptionPlan) {
      case 'pro':
        return { maxSites: 5, current: 0 } // This would come from context
      case 'agency':
        return { maxSites: 20, current: 0 }
      default:
        return { maxSites: 1, current: 0 }
    }
  }

  if (step === 2 && loading) {
    return (
      <div className="container py-12">
        <MicrositePreview variant="loading" />
      </div>
    )
  }

  if (step === 3) {
    return (
      <div className="container py-12">
        <div className="max-w-2xl mx-auto text-center">
          <div className="animate-bounce mb-6">
            <Zap className="h-16 w-16 mx-auto text-primary" />
          </div>
          <h1 className="text-heading mb-4">🎉 Microsite Deployed!</h1>
          <p className="text-lg text-gray-600 mb-8">
            Your microsite is now live and ready to drive conversions. 
            Redirecting to your dashboard...
          </p>
          <div className="animate-pulse">
            <div className="h-2 bg-primary rounded-full"></div>
          </div>
        </div>
      </div>
    )
  }

  if (step === 2) {
    return (
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setStep(1)}
              className="mr-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-heading mb-2">Review Your Microsite</h1>
              <p className="text-gray-600">Preview the generated content and deploy when ready.</p>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <div className="space-y-8">
            <MicrositePreview 
              microsite={currentMicrosite}
              onDeploy={handleDeploy}
            />

            {generatedContent && (
              <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-4">Generated Content Preview</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Homepage</h4>
                    <div className="bg-gray-50 rounded p-3 text-sm">
                      {generatedContent.homepage?.substring(0, 200)}...
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">About Page</h4>
                    <div className="bg-gray-50 rounded p-3 text-sm">
                      {generatedContent.about?.substring(0, 200)}...
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Contact Page</h4>
                    <div className="bg-gray-50 rounded p-3 text-sm">
                      {generatedContent.contact?.substring(0, 200)}...
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Additional Pages</h4>
                    <div className="space-y-2">
                      {generatedContent.pages?.map((page, index) => (
                        <div key={index} className="bg-gray-50 rounded p-2 text-sm">
                          <strong>{page.title}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-heading mb-4">Create New Microsite</h1>
          <p className="text-lg text-gray-600">
            Tell us about your project and we'll generate a complete marketing microsite with AI.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleCreate} className="space-y-6">
          <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
            <div className="space-y-6">
              <div>
                <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
                  What's your microsite about? *
                </label>
                <InputField
                  id="topic"
                  name="topic"
                  type="text"
                  placeholder="e.g., AI-powered productivity tools, sustainable fashion brand, local restaurant..."
                  value={formData.topic}
                  onChange={handleInputChange}
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Be specific about your product, service, or topic for better AI content generation.
                </p>
              </div>

              <div>
                <label htmlFor="competitorUrl" className="block text-sm font-medium text-gray-700 mb-2">
                  Competitor URL (optional)
                </label>
                <InputField
                  id="competitorUrl"
                  name="competitorUrl"
                  type="url"
                  placeholder="https://competitor-example.com"
                  value={formData.competitorUrl}
                  onChange={handleInputChange}
                  icon={<Globe className="h-4 w-4" />}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Our AI will analyze this site to understand your market and create competitive content.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Choose a template
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        formData.template === template.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-gray-300'
                      }`}
                      onClick={() => setFormData({ ...formData, template: template.id })}
                    >
                      <div className="font-medium mb-1">{template.name}</div>
                      <div className="text-sm text-gray-600">{template.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-accent/10 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Lightbulb className="h-5 w-5 text-accent mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-accent mb-1">Pro tip:</p>
                <p className="text-gray-700">
                  The more specific you are about your topic, the better our AI can create 
                  targeted content that resonates with your audience.
                </p>
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            size="lg" 
            className="w-full"
            disabled={loading || !formData.topic.trim()}
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Generating Microsite...
              </>
            ) : (
              <>
                <Zap className="mr-2 h-4 w-4" />
                Generate Microsite
              </>
            )}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            By creating a microsite, you agree to our terms of service. 
            Generation typically takes 30-60 seconds.
          </p>
        </div>
      </div>
    </div>
  )
}

export default CreateMicrositePage