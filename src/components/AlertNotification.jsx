import React from 'react'
import { AlertTriangle, Info, CheckCircle, XCircle, Clock } from 'lucide-react'

const AlertNotification = ({ alert, variant = 'default' }) => {
  const getAlertIcon = (type) => {
    switch (type) {
      case 'high': return <AlertTriangle className="h-5 w-5 text-danger" />
      case 'medium': return <AlertTriangle className="h-5 w-5 text-warning" />
      case 'low': return <Info className="h-5 w-5 text-primary" />
      case 'info': return <CheckCircle className="h-5 w-5 text-accent" />
      default: return <Info className="h-5 w-5 text-dark-text-secondary" />
    }
  }

  const getAlertColor = (type) => {
    switch (type) {
      case 'high': return 'border-l-danger bg-danger/5'
      case 'medium': return 'border-l-warning bg-warning/5'
      case 'low': return 'border-l-primary bg-primary/5'
      case 'info': return 'border-l-accent bg-accent/5'
      default: return 'border-l-dark-border bg-dark-bg'
    }
  }

  const formatTimeAgo = (timestamp) => {
    const now = new Date()
    const diff = Math.floor((now - timestamp) / 1000)
    
    if (diff < 60) return `${diff}s ago`
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return `${Math.floor(diff / 86400)}d ago`
  }

  return (
    <div className={`p-3 rounded-md border-l-4 ${getAlertColor(alert.type)} ${alert.acknowledged ? 'opacity-60' : ''}`}>
      <div className="flex items-start space-x-3">
        {getAlertIcon(alert.type)}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-dark-text">{alert.title}</h4>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-dark-text-secondary">{formatTimeAgo(alert.timestamp)}</span>
              {alert.acknowledged && (
                <CheckCircle className="h-4 w-4 text-accent" />
              )}
            </div>
          </div>
          <p className="text-sm text-dark-text-secondary mt-1">{alert.message}</p>
          {variant === 'detailed' && (
            <div className="flex items-center space-x-4 mt-2">
              <button className="text-xs text-primary hover:text-primary/80 transition-colors">
                Acknowledge
              </button>
              <button className="text-xs text-primary hover:text-primary/80 transition-colors">
                View Details
              </button>
              <button className="text-xs text-dark-text-secondary hover:text-dark-text transition-colors">
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AlertNotification