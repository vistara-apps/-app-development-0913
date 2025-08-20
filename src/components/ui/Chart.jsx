import { useState, useEffect, useRef } from 'react'
import { cn } from '../../lib/utils'

// Simple line chart component
const LineChart = ({
  data = [],
  width = '100%',
  height = 200,
  lineColor = 'var(--primary)',
  fillColor = 'rgba(var(--primary), 0.1)',
  showPoints = true,
  showLabels = true,
  showGrid = true,
  className,
  ...props
}) => {
  const svgRef = useRef(null)
  const [dimensions, setDimensions] = useState({ width: 0, height })
  
  // Update dimensions on resize
  useEffect(() => {
    if (!svgRef.current) return
    
    const updateDimensions = () => {
      if (svgRef.current) {
        const newWidth = svgRef.current.clientWidth
        setDimensions({ width: newWidth, height })
      }
    }
    
    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    
    return () => window.removeEventListener('resize', updateDimensions)
  }, [height])
  
  // Skip rendering if no data or dimensions
  if (!data.length || !dimensions.width) {
    return (
      <div 
        className={cn("bg-surface rounded-lg border border-border p-4 flex items-center justify-center", className)}
        style={{ height }}
        {...props}
      >
        <p className="text-sm text-gray-500">No data available</p>
      </div>
    )
  }
  
  // Prepare data for chart
  const values = data.map(d => d.value)
  const labels = data.map(d => d.label)
  const minValue = Math.min(...values)
  const maxValue = Math.max(...values)
  const padding = { top: 20, right: 20, bottom: 30, left: 40 }
  
  // Calculate chart dimensions
  const chartWidth = dimensions.width - padding.left - padding.right
  const chartHeight = dimensions.height - padding.top - padding.bottom
  
  // Scale functions
  const xScale = (index) => padding.left + (index * (chartWidth / (data.length - 1 || 1)))
  const yScale = (value) => {
    const range = maxValue - minValue || 1
    const normalizedValue = (value - minValue) / range
    return padding.top + chartHeight - (normalizedValue * chartHeight)
  }
  
  // Generate path for line
  const linePath = data.map((d, i) => {
    const x = xScale(i)
    const y = yScale(d.value)
    return `${i === 0 ? 'M' : 'L'} ${x},${y}`
  }).join(' ')
  
  // Generate path for area fill
  const areaPath = `${linePath} L ${xScale(data.length - 1)},${padding.top + chartHeight} L ${padding.left},${padding.top + chartHeight} Z`
  
  // Generate grid lines
  const gridLines = []
  if (showGrid) {
    // Horizontal grid lines
    const gridCount = 5
    for (let i = 0; i <= gridCount; i++) {
      const y = padding.top + (i * (chartHeight / gridCount))
      gridLines.push(
        <line 
          key={`h-${i}`}
          x1={padding.left} 
          y1={y} 
          x2={dimensions.width - padding.right} 
          y2={y}
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray="4,4"
        />
      )
    }
    
    // Vertical grid lines
    for (let i = 0; i < data.length; i++) {
      const x = xScale(i)
      gridLines.push(
        <line 
          key={`v-${i}`}
          x1={x} 
          y1={padding.top} 
          x2={x} 
          y2={padding.top + chartHeight}
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray="4,4"
        />
      )
    }
  }
  
  return (
    <div 
      className={cn("bg-surface rounded-lg border border-border p-4", className)}
      {...props}
    >
      <svg 
        ref={svgRef}
        width={width} 
        height={height}
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        preserveAspectRatio="none"
        aria-label="Line chart"
        role="img"
      >
        {/* Grid lines */}
        {gridLines}
        
        {/* Area fill */}
        <path 
          d={areaPath} 
          fill={fillColor}
          opacity="0.5"
        />
        
        {/* Line */}
        <path 
          d={linePath} 
          fill="none" 
          stroke={lineColor} 
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Data points */}
        {showPoints && data.map((d, i) => (
          <circle
            key={i}
            cx={xScale(i)}
            cy={yScale(d.value)}
            r="4"
            fill="white"
            stroke={lineColor}
            strokeWidth="2"
          />
        ))}
        
        {/* X-axis labels */}
        {showLabels && labels.map((label, i) => (
          <text
            key={i}
            x={xScale(i)}
            y={dimensions.height - 10}
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            className="text-gray-500 dark:text-gray-400"
          >
            {label}
          </text>
        ))}
        
        {/* Y-axis labels */}
        {showLabels && [0, 0.5, 1].map((ratio, i) => {
          const value = minValue + (maxValue - minValue) * ratio
          return (
            <text
              key={i}
              x={padding.left - 10}
              y={yScale(value) + 4}
              textAnchor="end"
              fontSize="10"
              fill="currentColor"
              className="text-gray-500 dark:text-gray-400"
            >
              {Math.round(value)}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

// Bar chart component
const BarChart = ({
  data = [],
  width = '100%',
  height = 200,
  barColor = 'var(--primary)',
  showLabels = true,
  showGrid = true,
  className,
  ...props
}) => {
  const svgRef = useRef(null)
  const [dimensions, setDimensions] = useState({ width: 0, height })
  
  // Update dimensions on resize
  useEffect(() => {
    if (!svgRef.current) return
    
    const updateDimensions = () => {
      if (svgRef.current) {
        const newWidth = svgRef.current.clientWidth
        setDimensions({ width: newWidth, height })
      }
    }
    
    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    
    return () => window.removeEventListener('resize', updateDimensions)
  }, [height])
  
  // Skip rendering if no data or dimensions
  if (!data.length || !dimensions.width) {
    return (
      <div 
        className={cn("bg-surface rounded-lg border border-border p-4 flex items-center justify-center", className)}
        style={{ height }}
        {...props}
      >
        <p className="text-sm text-gray-500">No data available</p>
      </div>
    )
  }
  
  // Prepare data for chart
  const values = data.map(d => d.value)
  const labels = data.map(d => d.label)
  const minValue = Math.min(0, ...values)
  const maxValue = Math.max(...values)
  const padding = { top: 20, right: 20, bottom: 30, left: 40 }
  
  // Calculate chart dimensions
  const chartWidth = dimensions.width - padding.left - padding.right
  const chartHeight = dimensions.height - padding.top - padding.bottom
  
  // Bar width with spacing
  const barWidth = (chartWidth / data.length) * 0.8
  const barSpacing = (chartWidth / data.length) * 0.2
  
  // Scale functions
  const xScale = (index) => padding.left + (index * (chartWidth / data.length)) + (barSpacing / 2)
  const yScale = (value) => {
    const range = maxValue - minValue || 1
    const normalizedValue = (value - minValue) / range
    return padding.top + chartHeight - (normalizedValue * chartHeight)
  }
  
  // Generate grid lines
  const gridLines = []
  if (showGrid) {
    // Horizontal grid lines
    const gridCount = 5
    for (let i = 0; i <= gridCount; i++) {
      const y = padding.top + (i * (chartHeight / gridCount))
      gridLines.push(
        <line 
          key={`h-${i}`}
          x1={padding.left} 
          y1={y} 
          x2={dimensions.width - padding.right} 
          y2={y}
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray="4,4"
        />
      )
    }
  }
  
  return (
    <div 
      className={cn("bg-surface rounded-lg border border-border p-4", className)}
      {...props}
    >
      <svg 
        ref={svgRef}
        width={width} 
        height={height}
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        preserveAspectRatio="none"
        aria-label="Bar chart"
        role="img"
      >
        {/* Grid lines */}
        {gridLines}
        
        {/* X-axis */}
        <line 
          x1={padding.left} 
          y1={padding.top + chartHeight} 
          x2={dimensions.width - padding.right} 
          y2={padding.top + chartHeight}
          stroke="var(--border)"
          strokeWidth="1"
        />
        
        {/* Bars */}
        {data.map((d, i) => {
          const x = xScale(i)
          const barHeight = Math.abs(yScale(minValue) - yScale(d.value))
          const y = d.value >= 0 ? yScale(d.value) : yScale(0)
          
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill={barColor}
              rx="2"
              opacity="0.8"
            />
          )
        })}
        
        {/* X-axis labels */}
        {showLabels && labels.map((label, i) => (
          <text
            key={i}
            x={xScale(i) + (barWidth / 2)}
            y={dimensions.height - 10}
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            className="text-gray-500 dark:text-gray-400"
          >
            {label}
          </text>
        ))}
        
        {/* Y-axis labels */}
        {showLabels && [0, 0.5, 1].map((ratio, i) => {
          const value = minValue + (maxValue - minValue) * ratio
          return (
            <text
              key={i}
              x={padding.left - 10}
              y={yScale(value) + 4}
              textAnchor="end"
              fontSize="10"
              fill="currentColor"
              className="text-gray-500 dark:text-gray-400"
            >
              {Math.round(value)}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

// Donut chart component
const DonutChart = ({
  data = [],
  width = '100%',
  height = 200,
  colors = ['var(--primary)', 'var(--accent)', '#10b981', '#f59e0b', '#ef4444'],
  showLabels = true,
  showLegend = true,
  className,
  ...props
}) => {
  const svgRef = useRef(null)
  const [dimensions, setDimensions] = useState({ width: 0, height })
  
  // Update dimensions on resize
  useEffect(() => {
    if (!svgRef.current) return
    
    const updateDimensions = () => {
      if (svgRef.current) {
        const newWidth = svgRef.current.clientWidth
        setDimensions({ width: newWidth, height })
      }
    }
    
    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    
    return () => window.removeEventListener('resize', updateDimensions)
  }, [height])
  
  // Skip rendering if no data or dimensions
  if (!data.length || !dimensions.width) {
    return (
      <div 
        className={cn("bg-surface rounded-lg border border-border p-4 flex items-center justify-center", className)}
        style={{ height }}
        {...props}
      >
        <p className="text-sm text-gray-500">No data available</p>
      </div>
    )
  }
  
  // Calculate total value
  const total = data.reduce((sum, d) => sum + d.value, 0)
  
  // Calculate chart dimensions
  const size = Math.min(dimensions.width, dimensions.height) - 40
  const radius = size / 2
  const innerRadius = radius * 0.6
  const centerX = dimensions.width / 2
  const centerY = dimensions.height / 2
  
  // Generate pie slices
  let startAngle = 0
  const slices = data.map((d, i) => {
    const percentage = d.value / total
    const angle = percentage * 360
    const endAngle = startAngle + angle
    
    // Calculate SVG arc path
    const startRad = (startAngle - 90) * Math.PI / 180
    const endRad = (endAngle - 90) * Math.PI / 180
    
    const x1 = centerX + innerRadius * Math.cos(startRad)
    const y1 = centerY + innerRadius * Math.sin(startRad)
    const x2 = centerX + radius * Math.cos(startRad)
    const y2 = centerY + radius * Math.sin(startRad)
    const x3 = centerX + radius * Math.cos(endRad)
    const y3 = centerY + radius * Math.sin(endRad)
    const x4 = centerX + innerRadius * Math.cos(endRad)
    const y4 = centerY + innerRadius * Math.sin(endRad)
    
    // Determine if the arc is more than 180 degrees
    const largeArcFlag = angle > 180 ? 1 : 0
    
    // Path for the slice
    const path = [
      `M ${x1} ${y1}`,
      `L ${x2} ${y2}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x3} ${y3}`,
      `L ${x4} ${y4}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x1} ${y1}`,
      'Z'
    ].join(' ')
    
    // Calculate label position
    const labelRad = (startAngle + angle / 2 - 90) * Math.PI / 180
    const labelRadius = (radius + innerRadius) / 2
    const labelX = centerX + labelRadius * Math.cos(labelRad)
    const labelY = centerY + labelRadius * Math.sin(labelRad)
    
    // Store the current end angle as the next start angle
    const currentStartAngle = startAngle
    startAngle = endAngle
    
    return {
      path,
      color: colors[i % colors.length],
      percentage,
      label: d.label,
      labelX,
      labelY,
      startAngle: currentStartAngle
    }
  })
  
  return (
    <div 
      className={cn("bg-surface rounded-lg border border-border p-4", className)}
      {...props}
    >
      <div className="flex flex-col md:flex-row items-center">
        <svg 
          ref={svgRef}
          width={width} 
          height={height}
          viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
          preserveAspectRatio="xMidYMid meet"
          aria-label="Donut chart"
          role="img"
        >
          {/* Donut slices */}
          {slices.map((slice, i) => (
            <path
              key={i}
              d={slice.path}
              fill={slice.color}
              stroke="var(--surface)"
              strokeWidth="1"
            />
          ))}
          
          {/* Center text showing total */}
          <text
            x={centerX}
            y={centerY}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="16"
            fontWeight="bold"
            fill="currentColor"
          >
            {total}
          </text>
          
          {/* Labels */}
          {showLabels && slices.map((slice, i) => {
            // Only show label if slice is big enough
            if (slice.percentage < 0.05) return null
            
            return (
              <text
                key={i}
                x={slice.labelX}
                y={slice.labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="10"
                fill="white"
                fontWeight="bold"
              >
                {Math.round(slice.percentage * 100)}%
              </text>
            )
          })}
        </svg>
        
        {/* Legend */}
        {showLegend && (
          <div className="mt-4 md:mt-0 md:ml-4 grid grid-cols-1 gap-2">
            {data.map((d, i) => (
              <div key={i} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-sm mr-2" 
                  style={{ backgroundColor: colors[i % colors.length] }}
                />
                <span className="text-xs text-gray-700 dark:text-gray-300">{d.label}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                  ({Math.round((d.value / total) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Export chart components
const Chart = {
  Line: LineChart,
  Bar: BarChart,
  Donut: DonutChart
}

export default Chart

