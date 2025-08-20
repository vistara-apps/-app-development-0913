import { cn } from '../../lib/utils'

const Skeleton = ({
  className,
  variant = 'default',
  width,
  height,
  ...props
}) => {
  const baseClasses = 'animate-pulse bg-gray-200 rounded'
  
  // Handle different variants
  const variantClasses = {
    default: '',
    circle: 'rounded-full',
    text: 'h-4 w-3/4',
    title: 'h-6 w-1/2',
    button: 'h-10 rounded-md',
    card: 'h-40 w-full',
    avatar: 'h-10 w-10 rounded-full',
    thumbnail: 'h-24 w-24 rounded-md',
  }
  
  const styles = {}
  if (width) styles.width = width
  if (height) styles.height = height
  
  return (
    <div
      className={cn(baseClasses, variantClasses[variant], className)}
      style={styles}
      aria-hidden="true"
      {...props}
    />
  )
}

// Predefined skeleton layouts
export const SkeletonText = ({ lines = 3, className, ...props }) => {
  return (
    <div className={cn('space-y-2', className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton 
          key={i} 
          variant="text" 
          className={i === lines - 1 ? 'w-2/3' : 'w-full'} 
        />
      ))}
    </div>
  )
}

export const SkeletonCard = ({ className, ...props }) => {
  return (
    <div 
      className={cn('border border-border rounded-lg p-4 space-y-4', className)}
      {...props}
    >
      <Skeleton variant="title" />
      <SkeletonText lines={2} />
      <div className="flex justify-between">
        <Skeleton variant="button" className="w-1/3" />
        <Skeleton variant="avatar" />
      </div>
    </div>
  )
}

export const SkeletonTable = ({ rows = 5, columns = 4, className, ...props }) => {
  return (
    <div className={cn('border border-border rounded-lg overflow-hidden', className)} {...props}>
      {/* Header */}
      <div className="bg-gray-50 p-4">
        <div className="grid grid-cols-12 gap-4">
          {Array.from({ length: columns }).map((_, i) => (
            <Skeleton 
              key={`header-${i}`} 
              className={`h-4 col-span-${12 / columns}`} 
            />
          ))}
        </div>
      </div>
      
      {/* Rows */}
      <div className="divide-y divide-border">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={`row-${rowIndex}`} className="p-4">
            <div className="grid grid-cols-12 gap-4">
              {Array.from({ length: columns }).map((_, colIndex) => (
                <Skeleton 
                  key={`cell-${rowIndex}-${colIndex}`} 
                  className={`h-4 col-span-${12 / columns}`} 
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skeleton

