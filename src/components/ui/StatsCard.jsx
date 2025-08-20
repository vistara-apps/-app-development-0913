import { cn } from '../../lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const StatsCard = ({
  title,
  value,
  previousValue,
  icon,
  trend,
  trendLabel,
  className,
  valuePrefix = '',
  valueSuffix = '',
  ...props
}) => {
  // Calculate trend if not provided
  let calculatedTrend = trend
  let calculatedTrendLabel = trendLabel
  
  if (previousValue !== undefined && trend === undefined) {
    const diff = value - previousValue
    calculatedTrend = diff === 0 ? 'neutral' : diff > 0 ? 'up' : 'down'
    
    // Calculate percentage change
    const percentChange = previousValue !== 0 
      ? Math.round((diff / Math.abs(previousValue)) * 100) 
      : 0
    
    calculatedTrendLabel = percentChange === 0 
      ? 'No change' 
      : `${percentChange > 0 ? '+' : ''}${percentChange}%`
  }
  
  // Determine trend color and icon
  const getTrendDetails = () => {
    switch (calculatedTrend) {
      case 'up':
        return {
          color: 'text-green-600',
          bgColor: 'bg-green-50 dark:bg-green-900/20',
          icon: <TrendingUp className="h-3 w-3" aria-hidden="true" />
        }
      case 'down':
        return {
          color: 'text-red-600',
          bgColor: 'bg-red-50 dark:bg-red-900/20',
          icon: <TrendingDown className="h-3 w-3" aria-hidden="true" />
        }
      default:
        return {
          color: 'text-gray-500',
          bgColor: 'bg-gray-50 dark:bg-gray-800',
          icon: <Minus className="h-3 w-3" aria-hidden="true" />
        }
    }
  }
  
  const { color, bgColor, icon: trendIcon } = getTrendDetails()
  
  return (
    <div 
      className={cn(
        "bg-surface border border-border rounded-lg p-4 shadow-card hover:shadow-lg transition-shadow",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {title}
        </h3>
        {icon && (
          <div className="text-primary">
            {icon}
          </div>
        )}
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <div className="text-2xl font-bold">
            {valuePrefix}{value}{valueSuffix}
          </div>
          
          {(calculatedTrend || calculatedTrendLabel) && (
            <div className="flex items-center mt-1">
              <div className={`flex items-center ${color} text-xs font-medium`}>
                <span className={`p-0.5 rounded-sm mr-1 ${bgColor}`}>
                  {trendIcon}
                </span>
                <span>{calculatedTrendLabel || `${calculatedTrend === 'up' ? '+' : ''}${value - (previousValue || 0)}`}</span>
              </div>
              {previousValue !== undefined && (
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                  vs {previousValue}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StatsCard

