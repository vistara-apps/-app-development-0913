import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import { Check, Zap, Crown, Building, ArrowRight } from 'lucide-react'

const PricingPage = () => {
  const { user } = useAuth()
  const [billingCycle, setBillingCycle] = useState('monthly')

  const plans = [
    {
      name: 'Free',
      icon: <Zap className="h-6 w-6" />,
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for trying out Vibe Autopublisher',
      features: [
        '1 microsite',
        'Basic AI content generation',
        'Standard templates',
        'Community support',
        'Basic rank tracking (5 keywords)'
      ],
      limitations: [
        'Limited content generation per month',
        'Basic templates only',
        'Community support only'
      ],
      buttonText: 'Start Free',
      highlighted: false
    },
    {
      name: 'Pro',
      icon: <Crown className="h-6 w-6" />,
      price: { monthly: 29, yearly: 24 },
      description: 'For solo creators and marketers',
      features: [
        '5 microsites',
        'Advanced AI content generation',
        'Premium templates',
        'Priority support',
        'Unlimited rank tracking',
        'Competitor analysis',
        'Custom domains',
        'SEO optimization tools'
      ],
      limitations: [],
      buttonText: 'Start Pro Trial',
      highlighted: true
    },
    {
      name: 'Agency',
      icon: <Building className="h-6 w-6" />,
      price: { monthly: 99, yearly: 79 },
      description: 'For agencies and larger teams',
      features: [
        '20 microsites',
        'Advanced AI content generation',
        'All premium templates',
        'Priority support',
        'Unlimited rank tracking',
        'Advanced competitor analysis',
        'Custom domains',
        'Team collaboration',
        'White-label options',
        'API access'
      ],
      limitations: [],
      buttonText: 'Start Agency Trial',
      highlighted: false
    }
  ]

  const faqs = [
    {
      question: 'What happens when I reach my microsite limit?',
      answer: 'You can upgrade to a higher plan to create more microsites, or delete existing ones to make room for new projects.'
    },
    {
      question: 'Can I change my plan at any time?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be prorated and reflected in your next billing cycle.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 30-day money-back guarantee for all paid plans. Contact support if you\'re not satisfied.'
    },
    {
      question: 'What AI model do you use for content generation?',
      answer: 'We use state-of-the-art language models including GPT-4 to generate high-quality, SEO-optimized content for your microsites.'
    },
    {
      question: 'Can I use my own domain with the generated microsites?',
      answer: 'Yes, Pro and Agency plans include custom domain support. You can connect your own domain to any deployed microsite.'
    }
  ]

  const handleSelectPlan = (planName) => {
    if (planName === 'Free') {
      // Handle free plan signup
      console.log('Starting free plan')
    } else {
      // Handle paid plan selection (would integrate with Stripe)
      console.log(`Starting ${planName} plan`)
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container text-center">
          <h1 className="text-display mb-6">Simple, transparent pricing</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Start free and scale as you grow.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <div className="bg-surface rounded-lg p-1 border border-border">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  billingCycle === 'yearly'
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yearly
                <span className="ml-2 text-xs bg-accent text-white px-2 py-1 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`bg-surface rounded-lg border-2 p-8 shadow-card relative ${
                  plan.highlighted
                    ? 'border-primary scale-105'
                    : 'border-border hover:border-gray-300'
                } transition-all duration-300`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                    <div className="text-primary">{plan.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">
                      ${plan.price[billingCycle]}
                    </span>
                    <span className="text-gray-600 ml-2">
                      /{billingCycle === 'yearly' ? 'mo (billed yearly)' : 'month'}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-full"
                  variant={plan.highlighted ? 'primary' : 'outline'}
                  onClick={() => handleSelectPlan(plan.name)}
                >
                  {plan.buttonText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                {user?.subscriptionPlan === plan.name.toLowerCase() && (
                  <div className="mt-4 text-center">
                    <span className="text-sm text-green-600 font-medium">
                      Current Plan
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 bg-surface">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4">Compare all features</h2>
            <p className="text-lg text-gray-600">
              See what's included in each plan to choose the right fit for your needs.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-border rounded-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">
                    Features
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                    Free
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                    Pro
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                    Agency
                  </th>
                </tr>
              </thead>
              <tbody className="bg-surface divide-y divide-border">
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">Microsites</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">1</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">5</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">20</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">AI Content Generation</td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">Rank Tracking</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">5 keywords</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">Unlimited</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">Unlimited</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">Custom Domains</td>
                  <td className="px-6 py-4 text-center text-gray-400">-</td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">Team Collaboration</td>
                  <td className="px-6 py-4 text-center text-gray-400">-</td>
                  <td className="px-6 py-4 text-center text-gray-400">-</td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">API Access</td>
                  <td className="px-6 py-4 text-center text-gray-400">-</td>
                  <td className="px-6 py-4 text-center text-gray-400">-</td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4">Frequently asked questions</h2>
            <p className="text-lg text-gray-600">
              Can't find the answer you're looking for? Contact our support team.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-surface rounded-lg border border-border p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-heading mb-4">Ready to launch your next campaign?</h2>
          <p className="text-xl mb-8 opacity-90">
            Start with our free plan and upgrade as your business grows.
          </p>
          <Button size="lg" variant="secondary">
            Get Started Now
            <Zap className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  )
}

export default PricingPage