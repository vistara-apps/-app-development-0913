import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Button from './ui/Button'
import ThemeToggle from './ui/ThemeToggle'
import { Zap, Menu, X, User, BarChart3, PlusCircle, CreditCard } from 'lucide-react'
import { useState, useEffect } from 'react'

const Layout = ({ children }) => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const navigation = [
    { 
      name: 'Dashboard', 
      href: '/dashboard', 
      requiresAuth: true,
      icon: <BarChart3 className="h-4 w-4 mr-2" aria-hidden="true" />
    },
    { 
      name: 'Create', 
      href: '/create', 
      requiresAuth: true,
      icon: <PlusCircle className="h-4 w-4 mr-2" aria-hidden="true" />
    },
    { 
      name: 'Rankings', 
      href: '/ranking', 
      requiresAuth: true,
      icon: <BarChart3 className="h-4 w-4 mr-2" aria-hidden="true" />
    },
    { 
      name: 'Pricing', 
      href: '/pricing', 
      requiresAuth: false,
      icon: <CreditCard className="h-4 w-4 mr-2" aria-hidden="true" />
    },
  ]

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActivePath = (path) => {
    return location.pathname === path
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <header 
        className={`sticky top-0 z-40 bg-surface border-b border-border transition-shadow duration-200 ${
          scrolled ? 'shadow-card' : ''
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link 
                to="/" 
                className="flex items-center space-x-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md"
                aria-label="Vibe Autopublisher Home"
              >
                <Zap className="h-8 w-8 text-primary" aria-hidden="true" />
                <span className="text-xl font-bold">Vibe Autopublisher</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => {
                if (item.requiresAuth && !user) return null
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`text-sm font-medium transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md ${
                      isActivePath(item.href)
                        ? 'text-primary'
                        : 'text-gray-600 dark:text-gray-300'
                    }`}
                    aria-current={isActivePath(item.href) ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Desktop Auth & Theme Toggle */}
            <div className="hidden md:flex items-center space-x-4">
              <ThemeToggle />
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <User className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{user.email}</span>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={logout}
                    aria-label="Sign out"
                  >
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    aria-label="Sign in to your account"
                  >
                    Sign In
                  </Button>
                  <Button 
                    size="sm"
                    aria-label="Get started with Vibe Autopublisher"
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile menu button and theme toggle */}
            <div className="md:hidden flex items-center space-x-2">
              <ThemeToggle />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md p-1"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div 
              id="mobile-menu"
              className="md:hidden py-4 border-t border-border animate-fade-in"
            >
              <div className="flex flex-col space-y-2">
                {navigation.map((item) => {
                  if (item.requiresAuth && !user) return null
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`px-3 py-2 text-sm font-medium transition-colors rounded-md flex items-center ${
                        isActivePath(item.href)
                          ? 'text-primary bg-primary/10'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActivePath(item.href) ? 'page' : undefined}
                    >
                      {item.icon}
                      {item.name}
                    </Link>
                  )
                })}
                <div className="pt-4 border-t border-border">
                  {user ? (
                    <div className="space-y-3">
                      <div className="px-3 py-2 flex items-center space-x-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <User className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="text-sm font-medium">{user.email}</span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={logout} 
                        className="w-full"
                        aria-label="Sign out"
                      >
                        Sign Out
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        aria-label="Sign in to your account"
                      >
                        Sign In
                      </Button>
                      <Button 
                        size="sm" 
                        className="w-full"
                        aria-label="Get started with Vibe Autopublisher"
                      >
                        Get Started
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-surface border-t border-border mt-auto">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-medium">Vibe Autopublisher</span>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              © 2024 Vibe Autopublisher. Launch marketing microsites in minutes with AI.
            </div>
            
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="Terms of Service"
              >
                Terms
              </a>
              <a 
                href="#" 
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="Privacy Policy"
              >
                Privacy
              </a>
              <a 
                href="#" 
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="Contact Us"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
