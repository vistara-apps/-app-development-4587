import React, { useState } from 'react'
import { Search, Filter, Plus, Play, Pause, RotateCcw } from 'lucide-react'
import IncidentTable from '../components/IncidentTable'

const Incidents = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterSeverity, setFilterSeverity] = useState('all')

  const incidents = [
    {
      id: 'INC-001',
      service: 'payment-service',
      severity: 'high',
      status: 'investigating',
      title: 'Elevated error rate in payment processing',
      detectedAt: '2024-01-15T10:30:00Z',
      assignee: 'Sarah Chen',
      rootCause: 'Database connection pool exhausted',
      remediationSteps: ['Scale database connections', 'Restart payment service', 'Monitor error rates'],
      remediationStatus: 'in-progress'
    },
    {
      id: 'INC-002',
      service: 'user-auth',
      severity: 'medium',
      status: 'acknowledged',
      title: 'Slow response times in authentication service',
      detectedAt: '2024-01-15T09:45:00Z',
      assignee: 'Mike Johnson',
      rootCause: 'Redis cache eviction causing repeated database hits',
      remediationSteps: ['Increase Redis memory', 'Optimize cache keys', 'Implement circuit breaker'],
      remediationStatus: 'pending'
    },
    {
      id: 'INC-003',
      service: 'analytics-pipeline',
      severity: 'low',
      status: 'resolved',
      title: 'Data ingestion lag detected',
      detectedAt: '2024-01-15T08:15:00Z',
      assignee: 'Alex Rodriguez',
      rootCause: 'Kafka consumer group rebalancing during deployment',
      remediationSteps: ['Completed deployment rollback', 'Implemented graceful shutdown'],
      remediationStatus: 'completed'
    }
  ]

  const filteredIncidents = incidents.filter(incident => {
    const matchesSearch = incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || incident.status === filterStatus
    const matchesSeverity = filterSeverity === 'all' || incident.severity === filterSeverity
    
    return matchesSearch && matchesStatus && matchesSeverity
  })

  const handleAutomatedRemediation = (incidentId) => {
    console.log(`Starting automated remediation for ${incidentId}`)
    // Implement automated remediation logic
  }

  const handleRollback = (incidentId) => {
    console.log(`Initiating rollback for ${incidentId}`)
    // Implement rollback logic
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-dark-text">Incident Management</h1>
          <p className="text-dark-text-secondary">AI-powered incident detection and automated remediation</p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create Incident</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-text-secondary" />
              <input
                type="text"
                placeholder="Search incidents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Status</option>
              <option value="investigating">Investigating</option>
              <option value="acknowledged">Acknowledged</option>
              <option value="resolved">Resolved</option>
            </select>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Severity</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Incident Details */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-dark-text">Active Incidents ({filteredIncidents.length})</h3>
        </div>
        <IncidentTable incidents={filteredIncidents} />
      </div>

      {/* Incident Details Modal/Panel */}
      {filteredIncidents.length > 0 && (
        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Incident Details: {filteredIncidents[0].id}</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-dark-text mb-3">Root Cause Analysis</h4>
              <div className="bg-dark-bg rounded-md p-4 border border-dark-border">
                <p className="text-dark-text-secondary">{filteredIncidents[0].rootCause}</p>
              </div>
              
              <h4 className="font-medium text-dark-text mb-3 mt-6">Remediation Steps</h4>
              <div className="space-y-2">
                {filteredIncidents[0].remediationSteps.map((step, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-dark-text-secondary">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-dark-text mb-3">Automated Actions</h4>
              <div className="space-y-3">
                <button
                  onClick={() => handleAutomatedRemediation(filteredIncidents[0].id)}
                  className="w-full bg-accent text-white px-4 py-2 rounded-md hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2"
                >
                  <Play className="h-4 w-4" />
                  <span>Start Automated Remediation</span>
                </button>
                
                <button
                  onClick={() => handleRollback(filteredIncidents[0].id)}
                  className="w-full bg-warning text-white px-4 py-2 rounded-md hover:bg-warning/90 transition-colors flex items-center justify-center space-x-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Initiate Rollback</span>
                </button>
                
                <button className="w-full bg-dark-border text-dark-text px-4 py-2 rounded-md hover:bg-dark-border/80 transition-colors flex items-center justify-center space-x-2">
                  <Pause className="h-4 w-4" />
                  <span>Pause Automation</span>
                </button>
              </div>

              <div className="mt-6">
                <h4 className="font-medium text-dark-text mb-3">Safety Guards</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-dark-bg rounded border border-dark-border">
                    <span className="text-sm text-dark-text">Rollback on failure</span>
                    <div className="w-8 h-4 bg-accent rounded-full relative">
                      <div className="w-3 h-3 bg-white rounded-full absolute right-0.5 top-0.5" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-dark-bg rounded border border-dark-border">
                    <span className="text-sm text-dark-text">Canary deployment</span>
                    <div className="w-8 h-4 bg-accent rounded-full relative">
                      <div className="w-3 h-3 bg-white rounded-full absolute right-0.5 top-0.5" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-dark-bg rounded border border-dark-border">
                    <span className="text-sm text-dark-text">Manual approval required</span>
                    <div className="w-8 h-4 bg-dark-border rounded-full relative">
                      <div className="w-3 h-3 bg-white rounded-full absolute left-0.5 top-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Incidents