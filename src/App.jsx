import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Incidents from './pages/Incidents'
import CostOptimization from './pages/CostOptimization'
import SREGamification from './pages/SREGamification'
import Integrations from './pages/Integrations'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/incidents" element={<Incidents />} />
        <Route path="/cost-optimization" element={<CostOptimization />} />
        <Route path="/sre-gamification" element={<SREGamification />} />
        <Route path="/integrations" element={<Integrations />} />
      </Routes>
    </Layout>
  )
}

export default App