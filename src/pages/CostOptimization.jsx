import React, { useState } from 'react'
import { DollarSign, TrendingDown, TrendingUp, Zap, Server, Database } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const CostOptimization = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d')

  const costData = [
    { month: 'Jan', current: 15420, projected: 12850, saved: 2570 },
    { month: 'Feb', current: 16890, projected: 13200, saved: 3690 },
    { month: 'Mar', current: 18200, projected: 14100, saved: 4100 },
    { month: 'Apr', current: 19500, projected: 15200, saved: 4300 },
    { month: 'May', current: 20100, projected: 15800, saved: 4300 },
    { month: 'Jun', current: 22000, projected: 16500, saved: 5500 }
  ]

  const resourceBreakdown = [
    { name: 'Compute', value: 12500, color: 'hsl(210, 91%, 45%)' },
    { name: 'Storage', value: 4200, color: 'hsl(130, 70%, 50%)' },
    { name: 'Database', value: 3800, color: 'hsl(35, 90%, 55%)' },
    { name: 'Networking', value: 1500, color: 'hsl(260, 91%, 55%)' }
  ]

  const recommendations = [
    {
      id: 1,
      type: 'rightsizing',
      title: 'Rightsizing Underutilized Instances',
      description: '15 EC2 instances showing < 20% CPU utilization over 30 days',
      potentialSavings: 2340,
      difficulty: 'easy',
      impact: 'high',
      resources: ['i-1234567890abcdef0', 'i-0987654321fedcba0', 'i-1a2b3c4d5e6f7g8h9'],
      action: 'downsize'
    },
    {
      id: 2,
      type: 'reserved',
      title: 'Reserved Instance Opportunities',
      description: 'Purchase RIs for consistent workloads to save up to 60%',
      potentialSavings: 4200,
      difficulty: 'medium',
      impact: 'high',
      resources: ['Production Web Tier', 'Database Cluster'],
      action: 'purchase'
    },
    {
      id: 3,
      type: 'storage',
      title: 'Storage Optimization',
      description: 'Move infrequently accessed data to cheaper storage tiers',
      potentialSavings: 890,
      difficulty: 'easy',
      impact: 'medium',
      resources: ['Old log files', 'Backup archives'],
      action: 'migrate'
    },
    {
      id: 4,
      type: 'scheduling',
      title: 'Dev/Test Environment Scheduling',
      description: 'Auto-shutdown non-production environments during off-hours',
      potentialSavings: 1560,
      difficulty: 'easy',
      impact: 'medium',
      resources: ['Development Environment', 'Staging Environment'],
      action: 'schedule'
    }
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-accent bg-accent/10 border-accent/20'
      case 'medium': return 'text-warning bg-warning/10 border-warning/20'
      case 'hard': return 'text-danger bg-danger/10 border-danger/20'
      default: return 'text-dark-text-secondary bg-dark-border/10'
    }
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-accent bg-accent/10 border-accent/20'
      case 'medium': return 'text-warning bg-warning/10 border-warning/20'
      case 'low': return 'text-dark-text-secondary bg-dark-border/10'
      default: return 'text-dark-text-secondary bg-dark-border/10'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'rightsizing': return <Server className="h-5 w-5 text-primary" />
      case 'reserved': return <DollarSign className="h-5 w-5 text-accent" />
      case 'storage': return <Database className="h-5 w-5 text-warning" />
      case 'scheduling': return <Zap className="h-5 w-5 text-purple-500" />
      default: return <Server className="h-5 w-5 text-dark-text-secondary" />
    }
  }

  const totalSavings = recommendations.reduce((sum, rec) => sum + rec.potentialSavings, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-dark-text">Cost Optimization</h1>
          <p className="text-dark-text-secondary">AI-driven insights to reduce cloud infrastructure costs</p>
        </div>
        <div className="flex gap-2">
          {['7d', '30d', '90d'].map((timeframe) => (
            <button
              key={timeframe}
              onClick={() => setSelectedTimeframe(timeframe)}
              className={`px-3 py-1 rounded-md text-sm transition-colors ${
                selectedTimeframe === timeframe
                  ? 'bg-primary text-white'
                  : 'bg-dark-border text-dark-text hover:bg-dark-border/80'
              }`}
            >
              {timeframe}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm font-medium">Monthly Spend</p>
              <p className="text-2xl font-semibold text-dark-text mt-2">$22,000</p>
              <div className="flex items-center mt-2 text-danger">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm">12% vs last month</span>
              </div>
            </div>
            <DollarSign className="h-8 w-8 text-danger" />
          </div>
        </div>

        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm font-medium">Potential Savings</p>
              <p className="text-2xl font-semibold text-dark-text mt-2">${totalSavings.toLocaleString()}</p>
              <div className="flex items-center mt-2 text-accent">
                <TrendingDown className="h-4 w-4 mr-1" />
                <span className="text-sm">25% reduction possible</span>
              </div>
            </div>
            <TrendingDown className="h-8 w-8 text-accent" />
          </div>
        </div>

        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm font-medium">Wasted Resources</p>
              <p className="text-2xl font-semibold text-dark-text mt-2">23</p>
              <div className="flex items-center mt-2 text-warning">
                <span className="text-sm">Underutilized instances</span>
              </div>
            </div>
            <Server className="h-8 w-8 text-warning" />
          </div>
        </div>

        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm font-medium">Efficiency Score</p>
              <p className="text-2xl font-semibold text-dark-text mt-2">68%</p>
              <div className="flex items-center mt-2 text-warning">
                <span className="text-sm">Room for improvement</span>
              </div>
            </div>
            <Zap className="h-8 w-8 text-warning" />
          </div>
        </div>
      </div>

      {/* Cost Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Cost Trends & Projections</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={costData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
              <XAxis dataKey="month" stroke="hsl(220, 15%, 60%)" fontSize={12} />
              <YAxis stroke="hsl(220, 15%, 60%)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(220, 18%, 12%)',
                  border: '1px solid hsl(220, 15%, 20%)',
                  borderRadius: '6px'
                }}
              />
              <Bar dataKey="current" fill="hsl(0, 80%, 50%)" />
              <Bar dataKey="projected" fill="hsl(130, 70%, 50%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Cost Breakdown by Resource Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={resourceBreakdown}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {resourceBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(220, 18%, 12%)',
                  border: '1px solid hsl(220, 15%, 20%)',
                  borderRadius: '6px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Optimization Recommendations */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-dark-text">Optimization Recommendations</h3>
          <p className="text-dark-text-secondary">AI-generated suggestions to reduce costs</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recommendations.map((recommendation) => (
              <div key={recommendation.id} className="bg-dark-bg rounded-md p-4 border border-dark-border">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getTypeIcon(recommendation.type)}
                    <div className="flex-1">
                      <h4 className="font-medium text-dark-text">{recommendation.title}</h4>
                      <p className="text-dark-text-secondary text-sm mt-1">{recommendation.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-2 mt-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium border ${getDifficultyColor(recommendation.difficulty)}`}>
                          {recommendation.difficulty}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium border ${getImpactColor(recommendation.impact)}`}>
                          {recommendation.impact} impact
                        </span>
                        <span className="text-xs text-dark-text-secondary">
                          {recommendation.resources.length} resources affected
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-accent font-semibold">
                      ${recommendation.potentialSavings.toLocaleString()}/month
                    </div>
                    <button className="mt-2 bg-primary text-white px-4 py-1 rounded text-sm hover:bg-primary/90 transition-colors">
                      Implement
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CostOptimization