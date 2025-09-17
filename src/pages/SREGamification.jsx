import React, { useState } from 'react'
import { Trophy, Target, Zap, Award, TrendingUp, Users, Clock, CheckCircle } from 'lucide-react'

const SREGamification = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Chen',
      avatar: 'SC',
      role: 'Senior SRE',
      score: 2847,
      level: 'Expert',
      badges: ['Incident Resolver', 'Cost Optimizer', 'Automation Master'],
      achievements: {
        incidentsResolved: 23,
        mttrImprovement: 15,
        costSaved: 4200,
        automationsCreated: 8
      }
    },
    {
      id: 2,
      name: 'Mike Johnson',
      avatar: 'MJ',
      role: 'SRE',
      score: 2156,
      level: 'Advanced',
      badges: ['Quick Responder', 'Documentation Hero'],
      achievements: {
        incidentsResolved: 18,
        mttrImprovement: 12,
        costSaved: 2800,
        automationsCreated: 5
      }
    },
    {
      id: 3,
      name: 'Alex Rodriguez',
      avatar: 'AR',
      role: 'SRE',
      score: 1924,
      level: 'Intermediate',
      badges: ['Team Player', 'Monitoring Guru'],
      achievements: {
        incidentsResolved: 15,
        mttrImprovement: 8,
        costSaved: 1900,
        automationsCreated: 6
      }
    }
  ]

  const sloMetrics = [
    {
      service: 'Payment Service',
      target: 99.9,
      current: 99.95,
      trend: 'up',
      owner: 'Sarah Chen'
    },
    {
      service: 'User Authentication',
      target: 99.5,
      current: 99.2,
      trend: 'down',
      owner: 'Mike Johnson'
    },
    {
      service: 'Analytics Pipeline',
      target: 99.0,
      current: 99.8,
      trend: 'up',
      owner: 'Alex Rodriguez'
    }
  ]

  const challenges = [
    {
      id: 1,
      title: 'Zero Downtime Week',
      description: 'Maintain 100% uptime for all critical services',
      progress: 85,
      reward: 500,
      participants: 3,
      deadline: '2024-01-22'
    },
    {
      id: 2,
      title: 'Cost Reduction Sprint',
      description: 'Identify and implement $5000 in monthly savings',
      progress: 60,
      reward: 750,
      participants: 2,
      deadline: '2024-01-28'
    },
    {
      id: 3,
      title: 'Automation Champion',
      description: 'Create 5 new automated remediation playbooks',
      progress: 40,
      reward: 600,
      participants: 4,
      deadline: '2024-01-30'
    }
  ]

  const getLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case 'expert': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
      case 'advanced': return 'text-purple-400 bg-purple-400/10 border-purple-400/20'
      case 'intermediate': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
      default: return 'text-dark-text-secondary bg-dark-border/10'
    }
  }

  const getBadgeColor = (badge) => {
    const colors = [
      'text-accent bg-accent/10 border-accent/20',
      'text-primary bg-primary/10 border-primary/20',
      'text-warning bg-warning/10 border-warning/20',
      'text-purple-400 bg-purple-400/10 border-purple-400/20'
    ]
    return colors[badge.length % colors.length]
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-dark-text">SRE Gamification</h1>
          <p className="text-dark-text-secondary">Performance tracking and team motivation through gamified SLOs</p>
        </div>
        <div className="flex gap-2">
          {['week', 'month', 'quarter'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1 rounded-md text-sm transition-colors capitalize ${
                selectedPeriod === period
                  ? 'bg-primary text-white'
                  : 'bg-dark-border text-dark-text hover:bg-dark-border/80'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Team Leaderboard */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-dark-text flex items-center">
            <Trophy className="h-5 w-5 mr-2 text-yellow-400" />
            Team Leaderboard
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {teamMembers.map((member, index) => (
              <div key={member.id} className="flex items-center justify-between p-4 bg-dark-bg rounded-md border border-dark-border">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl font-bold text-dark-text-secondary">#{index + 1}</span>
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                      {member.avatar}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-dark-text">{member.name}</h4>
                    <p className="text-sm text-dark-text-secondary">{member.role}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${getLevelColor(member.level)}`}>
                        {member.level}
                      </span>
                      <span className="text-sm font-semibold text-dark-text">{member.score} pts</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex flex-wrap gap-1 justify-end mb-2">
                    {member.badges.slice(0, 2).map((badge, badgeIndex) => (
                      <span key={badgeIndex} className={`px-2 py-1 rounded text-xs font-medium border ${getBadgeColor(badge)}`}>
                        {badge}
                      </span>
                    ))}
                    {member.badges.length > 2 && (
                      <span className="px-2 py-1 rounded text-xs font-medium border border-dark-border text-dark-text-secondary">
                        +{member.badges.length - 2}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-dark-text-secondary">
                    {member.achievements.incidentsResolved} incidents resolved
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SLO Performance */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-dark-text flex items-center">
            <Target className="h-5 w-5 mr-2 text-primary" />
            SLO Performance Dashboard
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {sloMetrics.map((slo, index) => (
              <div key={index} className="bg-dark-bg rounded-md p-4 border border-dark-border">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-dark-text">{slo.service}</h4>
                  <div className={`flex items-center ${slo.trend === 'up' ? 'text-accent' : 'text-danger'}`}>
                    <TrendingUp className={`h-4 w-4 ${slo.trend === 'down' ? 'rotate-180' : ''}`} />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-dark-text-secondary">Target:</span>
                    <span className="text-sm font-medium text-dark-text">{slo.target}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-dark-text-secondary">Current:</span>
                    <span className={`text-sm font-medium ${slo.current >= slo.target ? 'text-accent' : 'text-danger'}`}>
                      {slo.current}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-dark-text-secondary">Owner:</span>
                    <span className="text-sm text-dark-text">{slo.owner}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-3">
                  <div className="w-full bg-dark-border rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${slo.current >= slo.target ? 'bg-accent' : 'bg-danger'}`}
                      style={{ width: `${Math.min(100, (slo.current / slo.target) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Challenges */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-dark-text flex items-center">
            <Zap className="h-5 w-5 mr-2 text-warning" />
            Active Challenges
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="bg-dark-bg rounded-md p-4 border border-dark-border">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium text-dark-text">{challenge.title}</h4>
                  <Award className="h-5 w-5 text-yellow-400" />
                </div>
                
                <p className="text-sm text-dark-text-secondary mb-4">{challenge.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-dark-text-secondary">Progress</span>
                      <span className="text-sm font-medium text-dark-text">{challenge.progress}%</span>
                    </div>
                    <div className="w-full bg-dark-border rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${challenge.progress}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-dark-text-secondary">Reward:</span>
                    <span className="font-medium text-accent">{challenge.reward} pts</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-dark-text-secondary flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {challenge.participants} participants
                    </span>
                    <span className="text-dark-text-secondary flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {new Date(challenge.deadline).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <button className="w-full mt-4 bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-colors">
                  Join Challenge
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievement Gallery */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-dark-text flex items-center">
            <Award className="h-5 w-5 mr-2 text-yellow-400" />
            Recent Achievements
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Incident Resolver', description: 'Resolved 25+ incidents', icon: CheckCircle, color: 'text-accent' },
              { title: 'Cost Optimizer', description: 'Saved $10K+ in costs', icon: DollarSign, color: 'text-warning' },
              { title: 'Automation Master', description: 'Created 10+ automations', icon: Zap, color: 'text-primary' },
              { title: 'Team Player', description: 'Collaborated on 20+ incidents', icon: Users, color: 'text-purple-400' }
            ].map((achievement, index) => (
              <div key={index} className="bg-dark-bg rounded-md p-4 border border-dark-border text-center">
                <achievement.icon className={`h-8 w-8 mx-auto mb-2 ${achievement.color}`} />
                <h4 className="font-medium text-dark-text mb-1">{achievement.title}</h4>
                <p className="text-xs text-dark-text-secondary">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SREGamification