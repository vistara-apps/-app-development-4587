import React, { useState, useEffect } from 'react'
import { 
  Activity, 
  AlertCircle, 
  DollarSign, 
  TrendingUp,
  Server,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUp,
  ArrowDown
} from 'lucide-react'
import MetricChart from '../components/MetricChart'
import IncidentTable from '../components/IncidentTable'
import AlertNotification from '../components/AlertNotification'

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    systemHealth: 98.5,
    activeIncidents: 3,
    costSavings: 15420,
    sloCompliance: 99.2
  })

  const [realtimeData, setRealtimeData] = useState([])
  const [incidents, setIncidents] = useState([])
  const [alerts, setAlerts] = useState([])

  // Simulate real-time data updates
  useEffect(() => {
    const generateRealtimeData = () => {
      const now = new Date()
      const data = []
      for (let i = 23; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60 * 1000)
        data.push({
          time: timestamp.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
          cpu: Math.random() * 30 + 20,
          memory: Math.random() * 40 + 30,
          responseTime: Math.random() * 200 + 100,
          errorRate: Math.random() * 2 + 0.1
        })
      }
      return data
    }

    const generateIncidents = () => [
      {
        id: 'INC-001',
        service: 'payment-service',
        severity: 'high',
        status: 'investigating',
        title: 'Elevated error rate in payment processing',
        detectedAt: '2024-01-15T10:30:00Z',
        assignee: 'Sarah Chen'
      },
      {
        id: 'INC-002',
        service: 'user-auth',
        severity: 'medium',
        status: 'acknowledged',
        title: 'Slow response times in authentication service',
        detectedAt: '2024-01-15T09:45:00Z',
        assignee: 'Mike Johnson'
      },
      {
        id: 'INC-003',
        service: 'analytics-pipeline',
        severity: 'low',
        status: 'resolved',
        title: 'Data ingestion lag detected',
        detectedAt: '2024-01-15T08:15:00Z',
        assignee: 'Alex Rodriguez'
      }
    ]

    const generateAlerts = () => [
      {
        id: 'ALT-001',
        type: 'high',
        title: 'CPU usage spike detected',
        message: 'production-web-01 showing 85% CPU utilization',
        timestamp: new Date(Date.now() - 300000),
        acknowledged: false
      },
      {
        id: 'ALT-002',
        type: 'medium',
        title: 'SLO breach warning',
        message: 'user-service response time approaching SLO threshold',
        timestamp: new Date(Date.now() - 600000),
        acknowledged: false
      },
      {
        id: 'ALT-003',
        type: 'info',
        title: 'Automated remediation completed',
        message: 'Successfully scaled payment-service replicas from 3 to 5',
        timestamp: new Date(Date.now() - 900000),
        acknowledged: true
      }
    ]

    setRealtimeData(generateRealtimeData())
    setIncidents(generateIncidents())
    setAlerts(generateAlerts())

    // Update real-time data every 30 seconds
    const interval = setInterval(() => {
      setRealtimeData(generateRealtimeData())
      setMetrics(prev => ({
        ...prev,
        systemHealth: Math.max(95, Math.min(100, prev.systemHealth + (Math.random() - 0.5) * 2)),
        activeIncidents: Math.max(0, prev.activeIncidents + Math.floor((Math.random() - 0.7) * 2)),
        costSavings: prev.costSavings + Math.floor(Math.random() * 100),
        sloCompliance: Math.max(98, Math.min(100, prev.sloCompliance + (Math.random() - 0.5) * 0.5))
      }))
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const MetricCard = ({ title, value, change, icon: Icon, color = 'text-accent' }) => (
    <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-dark-text-secondary text-sm font-medium">{title}</p>
          <p className="text-2xl font-semibold text-dark-text mt-2">{value}</p>
          {change && (
            <div className={`flex items-center mt-2 ${change > 0 ? 'text-accent' : 'text-danger'}`}>
              {change > 0 ? <ArrowUp className="h-4 w-4 mr-1" /> : <ArrowDown className="h-4 w-4 mr-1" />}
              <span className="text-sm">{Math.abs(change)}%</span>
            </div>
          )}
        </div>
        <Icon className={`h-8 w-8 ${color}`} />
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="gradient-bg rounded-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-4">AI-powered operations system for your infrastructure</h1>
        <p className="text-xl opacity-90 mb-6">
          Proactive monitoring, intelligent incident response, and automated cost optimization powered by advanced AI.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-white text-primary px-6 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors">
            View Live Demo
          </button>
          <button className="border border-white/30 text-white px-6 py-2 rounded-md font-medium hover:bg-white/10 transition-colors">
            Schedule Demo
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="System Health"
          value={`${metrics.systemHealth.toFixed(1)}%`}
          change={0.3}
          icon={Activity}
          color="text-accent"
        />
        <MetricCard
          title="Active Incidents"
          value={metrics.activeIncidents}
          change={-12}
          icon={AlertCircle}
          color="text-warning"
        />
        <MetricCard
          title="Cost Savings"
          value={`$${metrics.costSavings.toLocaleString()}`}
          change={8.2}
          icon={DollarSign}
          color="text-accent"
        />
        <MetricCard
          title="SLO Compliance"
          value={`${metrics.sloCompliance.toFixed(1)}%`}
          change={0.1}
          icon={TrendingUp}
          color="text-accent"
        />
      </div>

      {/* Real-time Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">System Performance</h3>
          <MetricChart data={realtimeData} />
        </div>
        
        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {alerts.slice(0, 5).map((alert) => (
              <AlertNotification key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      </div>

      {/* Active Incidents */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-dark-text">Active Incidents</h3>
        </div>
        <IncidentTable incidents={incidents} />
      </div>

      {/* AI Insights */}
      <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
        <h3 className="text-lg font-semibold text-dark-text mb-4">AI Insights & Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-dark-bg rounded-md p-4 border border-dark-border">
            <div className="flex items-center mb-2">
              <CheckCircle className="h-5 w-5 text-accent mr-2" />
              <span className="font-medium text-dark-text">Cost Optimization</span>
            </div>
            <p className="text-sm text-dark-text-secondary">
              Identified 12 underutilized instances that could save $2,340/month
            </p>
          </div>
          <div className="bg-dark-bg rounded-md p-4 border border-dark-border">
            <div className="flex items-center mb-2">
              <Clock className="h-5 w-5 text-warning mr-2" />
              <span className="font-medium text-dark-text">Performance Alert</span>
            </div>
            <p className="text-sm text-dark-text-secondary">
              Database queries showing 15% increase in latency over past hour
            </p>
          </div>
          <div className="bg-dark-bg rounded-md p-4 border border-dark-border">
            <div className="flex items-center mb-2">
              <Server className="h-5 w-5 text-primary mr-2" />
              <span className="font-medium text-dark-text">Capacity Planning</span>
            </div>
            <p className="text-sm text-dark-text-secondary">
              Recommend scaling web tier by 20% before predicted traffic spike
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard