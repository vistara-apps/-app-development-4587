import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const MetricChart = ({ data, variant = 'line' }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-surface border border-dark-border rounded-md p-3 shadow-lg">
          <p className="text-dark-text font-medium">{`Time: ${label}`}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.dataKey}: ${entry.value.toFixed(1)}${entry.dataKey === 'cpu' || entry.dataKey === 'memory' ? '%' : entry.dataKey === 'responseTime' ? 'ms' : '%'}`}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  if (variant === 'area') {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
          <XAxis dataKey="time" stroke="hsl(220, 15%, 60%)" fontSize={12} />
          <YAxis stroke="hsl(220, 15%, 60%)" fontSize={12} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="cpu"
            stackId="1"
            stroke="hsl(130, 70%, 50%)"
            fill="hsl(130, 70%, 50%)"
            fillOpacity={0.6}
          />
          <Area
            type="monotone"
            dataKey="memory"
            stackId="1"
            stroke="hsl(210, 91%, 45%)"
            fill="hsl(210, 91%, 45%)"
            fillOpacity={0.6}
          />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
        <XAxis dataKey="time" stroke="hsl(220, 15%, 60%)" fontSize={12} />
        <YAxis stroke="hsl(220, 15%, 60%)" fontSize={12} />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="monotone" 
          dataKey="cpu" 
          stroke="hsl(130, 70%, 50%)" 
          strokeWidth={2}
          dot={{ fill: 'hsl(130, 70%, 50%)', strokeWidth: 2, r: 3 }}
        />
        <Line 
          type="monotone" 
          dataKey="memory" 
          stroke="hsl(210, 91%, 45%)" 
          strokeWidth={2}
          dot={{ fill: 'hsl(210, 91%, 45%)', strokeWidth: 2, r: 3 }}
        />
        <Line 
          type="monotone" 
          dataKey="responseTime" 
          stroke="hsl(35, 90%, 55%)" 
          strokeWidth={2}
          dot={{ fill: 'hsl(35, 90%, 55%)', strokeWidth: 2, r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default MetricChart