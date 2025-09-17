import React from 'react'
import { AlertCircle, Clock, CheckCircle, User } from 'lucide-react'

const IncidentTable = ({ incidents, variant = 'detailed' }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-danger bg-danger/10 border-danger/20'
      case 'medium': return 'text-warning bg-warning/10 border-warning/20'
      case 'low': return 'text-accent bg-accent/10 border-accent/20'
      default: return 'text-dark-text-secondary bg-dark-border/10'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'investigating': return <AlertCircle className="h-4 w-4 text-danger" />
      case 'acknowledged': return <Clock className="h-4 w-4 text-warning" />
      case 'resolved': return <CheckCircle className="h-4 w-4 text-accent" />
      default: return <AlertCircle className="h-4 w-4 text-dark-text-secondary" />
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (variant === 'compact') {
    return (
      <div className="space-y-2">
        {incidents.map((incident) => (
          <div key={incident.id} className="flex items-center justify-between p-3 bg-dark-bg rounded-md border border-dark-border">
            <div className="flex items-center space-x-3">
              {getStatusIcon(incident.status)}
              <div>
                <p className="font-medium text-dark-text text-sm">{incident.title}</p>
                <p className="text-xs text-dark-text-secondary">{incident.service}</p>
              </div>
            </div>
            <span className={`px-2 py-1 rounded text-xs font-medium border ${getSeverityColor(incident.severity)}`}>
              {incident.severity}
            </span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-dark-border">
            <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Incident ID</th>
            <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Service</th>
            <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Title</th>
            <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Severity</th>
            <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Status</th>
            <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Detected</th>
            <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Assignee</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident.id} className="border-b border-dark-border hover:bg-dark-bg/50 transition-colors">
              <td className="py-3 px-4">
                <span className="font-mono text-sm text-dark-text">{incident.id}</span>
              </td>
              <td className="py-3 px-4">
                <span className="text-dark-text">{incident.service}</span>
              </td>
              <td className="py-3 px-4">
                <span className="text-dark-text">{incident.title}</span>
              </td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded text-xs font-medium border ${getSeverityColor(incident.severity)}`}>
                  {incident.severity}
                </span>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(incident.status)}
                  <span className="text-dark-text capitalize">{incident.status}</span>
                </div>
              </td>
              <td className="py-3 px-4">
                <span className="text-dark-text-secondary text-sm">{formatTime(incident.detectedAt)}</span>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-dark-text-secondary" />
                  <span className="text-dark-text text-sm">{incident.assignee}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default IncidentTable