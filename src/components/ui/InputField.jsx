import { forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const inputVariants = cva(
  'flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: '',
        withIcon: 'pl-10',
        disabled: 'bg-muted cursor-not-allowed',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

const InputField = forwardRef(({ className, variant, icon, ...props }, ref) => {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
          {icon}
        </div>
      )}
      <input
        className={cn(inputVariants({ variant: icon ? 'withIcon' : variant, className }))}
        ref={ref}
        {...props}
      />
    </div>
  )
})

InputField.displayName = 'InputField'

export default InputField