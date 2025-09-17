import React, { useState } from 'react'
import { Search, Plus, ExternalLink, Settings, Check, X } from 'lucide-react'

const Integrations = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const integrations = [
    {
      id: 1,
      name: 'AWS CloudWatch',
      category: 'monitoring',
      description: 'Monitor AWS resources and applications with CloudWatch metrics and logs',
      logo: '☁️',
      status: 'connected',
      features: ['Metrics', 'Logs', 'Alarms', 'Dashboards'],
      setupComplexity: 'easy',
      documentation: 'https://docs.aws.amazon.com/cloudwatch/'
    },
    {
      id: 2,
      name: 'Datadog',
      category: 'monitoring',
      description: 'Full-stack observability platform with metrics, traces, and logs',
      logo: '🐕',
      status: 'connected',
      features: ['APM', 'Infrastructure', 'Logs', 'Synthetics'],
      setupComplexity: 'medium',
      documentation: 'https://docs.datadoghq.com/'
    },
    {
      id: 3,
      name: 'PagerDuty',
      category: 'incident',
      description: 'Incident response platform for real-time operations',
      logo: '📟',
      status: 'available',
      features: ['Alerting', 'On-call', 'Escalation', 'Analytics'],
      setupComplexity: 'easy',
      documentation: 'https://developer.pagerduty.com/'
    },
    {
      id: 4,
      name: 'Slack',
      category: 'communication',
      description: 'Team communication and collaboration platform',
      logo: '💬',
      status: 'connected',
      features: ['Notifications', 'ChatOps', 'Workflows', 'Bots'],
      setupComplexity: 'easy',
      documentation: 'https://api.slack.com/'
    },
    {
      id: 5,
      name: 'Terraform',
      category: 'infrastructure',
      description: 'Infrastructure as Code tool for cloud resource management',
      logo: '🏗️',
      status: 'available',
      features: ['IaC', 'State Management', 'Providers', 'Modules'],
      setupComplexity: 'hard',
      documentation: 'https://terraform.io/docs/'
    },
    {
      id: 6,
      name: 'Kubernetes',
      category: 'infrastructure',
      description: 'Container orchestration platform for modern applications',
      logo: '⎈',
      status: 'connected',
      features: ['Orchestration', 'Scaling', 'Networking', 'Storage'],
      setupComplexity: 'hard',
      documentation: 'https://kubernetes.io/docs/'
    },
    {
      id: 7,
      name: 'Prometheus',
      category: 'monitoring',
      description: 'Open-source monitoring and alerting toolkit',
      logo: '🔥',
      status: 'available',
      features: ['Metrics', 'Alerting', 'Time Series', 'PromQL'],
      setupComplexity: 'medium',
      documentation: 'https://prometheus.io/docs/'
    },
    {
      id: 8,
      name: 'Grafana',
      category: 'visualization',
      description: 'Analytics and interactive visualization web application',
      logo: '📊',
      status: 'connected',
      features: ['Dashboards', 'Alerting', 'Panels', 'Plugins'],
      setupComplexity: 'medium',
      documentation: 'https://grafana.com/docs/'
    },
    {
      id: 9,
      name: 'Jenkins',
      category: 'ci-cd',
      description: 'Automation server for building, testing, and deploying',
      logo: '⚙️',
      status: 'available',
      features: ['Pipelines', 'Plugins', 'Build', 'Deploy'],
      setupComplexity: 'medium',
      documentation: 'https://jenkins.io/doc/'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Categories', count: integrations.length },
    { id: 'monitoring', name: 'Monitoring', count: integrations.filter(i => i.category === 'monitoring').length },
    { id: 'incident', name: 'Incident Management', count: integrations.filter(i => i.category === 'incident').length },
    { id: 'communication', name: 'Communication', count: integrations.filter(i => i.category === 'communication').length },
    { id: 'infrastructure', name: 'Infrastructure', count: integrations.filter(i => i.category === 'infrastructure').length },
    { id: 'visualization', name: 'Visualization', count: integrations.filter(i => i.category === 'visualization').length },
    { id: 'ci-cd', name: 'CI/CD', count: integrations.filter(i => i.category === 'ci-cd').length }
  ]

  const filteredIntegrations = integrations.filter(integration => {
    const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || integration.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-accent bg-accent/10 border-accent/20'
      case 'available': return 'text-dark-text-secondary bg-dark-border/10 border-dark-border'
      case 'error': return 'text-danger bg-danger/10 border-danger/20'
      default: return 'text-dark-text-secondary bg-dark-border/10'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return <Check className="h-4 w-4 text-accent" />
      case 'available': return <Plus className="h-4 w-4 text-dark-text-secondary" />
      case 'error': return <X className="h-4 w-4 text-danger" />
      default: return <Settings className="h-4 w-4 text-dark-text-secondary" />
    }
  }

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'easy': return 'text-accent bg-accent/10 border-accent/20'
      case 'medium': return 'text-warning bg-warning/10 border-warning/20'
      case 'hard': return 'text-danger bg-danger/10 border-danger/20'
      default: return 'text-dark-text-secondary bg-dark-border/10'
    }
  }

  const handleConnect = (integration) => {
    console.log(`Connecting to ${integration.name}`)
    // Implement connection logic
  }

  const handleConfigure = (integration) => {
    console.log(`Configuring ${integration.name}`)
    // Implement configuration logic
  }

  const connectedCount = integrations.filter(i => i.status === 'connected').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-dark-text">Integration Marketplace</h1>
          <p className="text-dark-text-secondary">
            Connect PredictOps AI with your existing tools and workflows • {connectedCount}/{integrations.length} connected
          </p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Request Integration</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-text-secondary" />
              <input
                type="text"
                placeholder="Search integrations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setCategoryFilter(category.id)}
                className={`px-3 py-2 rounded-md text-sm transition-colors flex items-center space-x-1 ${
                  categoryFilter === category.id
                    ? 'bg-primary text-white'
                    : 'bg-dark-border text-dark-text hover:bg-dark-border/80'
                }`}
              >
                <span>{category.name}</span>
                <span className="text-xs opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Integration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => (
          <div key={integration.id} className="bg-dark-surface rounded-lg border border-dark-border p-6 hover:border-primary/30 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{integration.logo}</div>
                <div>
                  <h3 className="font-medium text-dark-text">{integration.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(integration.status)}`}>
                      {integration.status}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${getComplexityColor(integration.setupComplexity)}`}>
                      {integration.setupComplexity} setup
                    </span>
                  </div>
                </div>
              </div>
              {getStatusIcon(integration.status)}
            </div>

            <p className="text-dark-text-secondary text-sm mb-4">{integration.description}</p>

            <div className="mb-4">
              <h4 className="text-sm font-medium text-dark-text mb-2">Features</h4>
              <div className="flex flex-wrap gap-1">
                {integration.features.map((feature, index) => (
                  <span key={index} className="px-2 py-1 bg-dark-bg rounded text-xs text-dark-text-secondary border border-dark-border">
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                {integration.status === 'connected' ? (
                  <button
                    onClick={() => handleConfigure(integration)}
                    className="bg-dark-border text-dark-text px-3 py-1 rounded text-sm hover:bg-dark-border/80 transition-colors flex items-center space-x-1"
                  >
                    <Settings className="h-3 w-3" />
                    <span>Configure</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleConnect(integration)}
                    className="bg-primary text-white px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors flex items-center space-x-1"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Connect</span>
                  </button>
                )}
              </div>
              
              <a
                href={integration.documentation}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors flex items-center space-x-1 text-sm"
              >
                <span>Docs</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Popular Runbooks */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-dark-text">Popular Runbooks & Automations</h3>
          <p className="text-dark-text-secondary">Community-contributed remediation playbooks</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                name: 'Auto-scale on High CPU',
                description: 'Automatically scale instances when CPU exceeds threshold',
                downloads: 1250,
                rating: 4.8,
                author: 'PredictOps Team'
              },
              {
                name: 'Database Connection Pool Recovery',
                description: 'Restart services when database connections are exhausted',
                downloads: 890,
                rating: 4.6,
                author: 'Community'
              },
              {
                name: 'Memory Leak Detection & Restart',
                description: 'Detect memory leaks and gracefully restart affected services',
                downloads: 742,
                rating: 4.7,
                author: 'Sarah Chen'
              }
            ].map((runbook, index) => (
              <div key={index} className="bg-dark-bg rounded-md p-4 border border-dark-border">
                <h4 className="font-medium text-dark-text mb-2">{runbook.name}</h4>
                <p className="text-sm text-dark-text-secondary mb-3">{runbook.description}</p>
                <div className="flex items-center justify-between text-xs text-dark-text-secondary">
                  <span>{runbook.downloads} downloads</span>
                  <span>⭐ {runbook.rating}</span>
                  <span>by {runbook.author}</span>
                </div>
                <button className="w-full mt-3 bg-primary text-white py-1 rounded text-sm hover:bg-primary/90 transition-colors">
                  Install
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Integrations