import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import { Zap, Globe, TrendingUp, Code, ArrowRight, CheckCircle } from 'lucide-react'

const HomePage = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "AI-Powered Generation",
      description: "Create complete Next.js microsites with AI-generated content in minutes"
    },
    {
      icon: <Globe className="h-8 w-8 text-accent" />,
      title: "Instant Deployment",
      description: "Deploy directly to Vercel with one click and get your site live immediately"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-500" />,
      title: "Rank Tracking",
      description: "Monitor your SEO performance with automated keyword ranking reports"
    },
    {
      icon: <Code className="h-8 w-8 text-purple-500" />,
      title: "MDX Content",
      description: "Get SEO-optimized content in MDX format ready for modern web frameworks"
    }
  ]

  const benefits = [
    "Generate 5 pages of professional content",
    "Deploy to production-ready hosting",
    "Track keyword rankings automatically",
    "Competitor analysis and insights",
    "Responsive design templates",
    "SEO optimization built-in"
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-display mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Launch marketing microsites in minutes with AI
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Generate shippable Next.js marketing microsites with AI-powered content and automated rank tracking. 
              Perfect for solo creators and marketers who need to move fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <Button size="lg" asChild>
                  <Link to="/create">
                    <Zap className="mr-2 h-5 w-5" />
                    Create Your First Microsite
                  </Link>
                </Button>
              ) : (
                <Button size="lg">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              )}
              <Button variant="outline" size="lg" asChild>
                <Link to="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4">Everything you need to launch fast</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From AI content generation to automated deployment, we handle the technical complexity 
              so you can focus on your marketing strategy.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg border border-border hover:shadow-card transition-shadow">
                <div className="mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-bg">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-heading mb-6">Ship faster with AI-powered automation</h2>
              <p className="text-lg text-gray-600 mb-8">
                Stop spending weeks building landing pages. Our AI generates complete microsites 
                with professional content, optimized for search engines and ready to convert.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link to={user ? "/create" : "/pricing"}>
                    {user ? "Start Building" : "Get Started"}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-surface rounded-lg shadow-card p-6 border border-border">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                  </div>
                  <div className="bg-primary/10 rounded p-4">
                    <div className="text-sm text-primary font-medium">✨ AI Generated Content</div>
                    <div className="text-xs text-gray-600 mt-1">Homepage, About, Contact + 2 custom pages</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-heading mb-4">Ready to launch your next marketing campaign?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join creators and marketers who are shipping faster with AI-powered microsites.
          </p>
          <Button size="lg" variant="secondary">
            Start Building Now
            <Zap className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  )
}

export default HomePage