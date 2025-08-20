import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { MicrositeProvider } from './contexts/MicrositeContext'
import { ThemeProvider } from './contexts/ThemeContext'
import Layout from './components/Layout'
import Toast, { ToastContainer } from './components/ui/Toast'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import CreateMicrositePage from './pages/CreateMicrositePage'
import MicrositeDetailPage from './pages/MicrositeDetailPage'
import RankTrackingPage from './pages/RankTrackingPage'
import PricingPage from './pages/PricingPage'

function App() {
  const [toasts, setToasts] = useState([])
  
  // Toast management functions
  const createToast = (toast) => {
    const id = Math.random().toString(36).substring(2, 9)
    setToasts(prev => [...prev, { id, ...toast }])
    return id
  }
  
  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }
  
  // Toast context value
  const toastContextValue = {
    toasts,
    createToast,
    removeToast
  }
  
  return (
    <ThemeProvider>
      <ToastContext.Provider value={toastContextValue}>
        <AuthProvider>
          <MicrositeProvider>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/create" element={<CreateMicrositePage />} />
                <Route path="/microsite/:id" element={<MicrositeDetailPage />} />
                <Route path="/ranking" element={<RankTrackingPage />} />
                <Route path="/pricing" element={<PricingPage />} />
              </Routes>
              
              {/* Toast notifications */}
              <ToastContainer>
                {toasts.map(toast => (
                  <Toast
                    key={toast.id}
                    {...toast}
                    onClose={() => removeToast(toast.id)}
                  />
                ))}
              </ToastContainer>
            </Layout>
          </MicrositeProvider>
        </AuthProvider>
      </ToastContext.Provider>
    </ThemeProvider>
  )
}

// Create a context for toast management
import { createContext, useContext } from 'react'

export const ToastContext = createContext({
  toasts: [],
  createToast: () => {},
  removeToast: () => {}
})

export const useToast = () => useContext(ToastContext)

// Helper function to create toasts - will be used inside the component

export default App
