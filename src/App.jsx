import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { MicrositeProvider } from './contexts/MicrositeContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import CreateMicrositePage from './pages/CreateMicrositePage'
import MicrositeDetailPage from './pages/MicrositeDetailPage'
import RankTrackingPage from './pages/RankTrackingPage'
import PricingPage from './pages/PricingPage'

function App() {
  return (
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
        </Layout>
      </MicrositeProvider>
    </AuthProvider>
  )
}

export default App