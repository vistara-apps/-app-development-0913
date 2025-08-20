import { forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { Loader2 } from 'lucide-react'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-white hover:bg-primary/90 active:bg-primary/95',
        secondary: 'bg-accent text-white hover:bg-accent/90 active:bg-accent/95',
        outline: 'border border-border bg-surface hover:bg-muted/50 active:bg-muted text-gray-900',
        destructive: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700',
        ghost: 'hover:bg-muted/50 active:bg-muted text-gray-900',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        xs: 'h-8 px-2 text-xs',
        sm: 'h-9 px-3',
        default: 'h-10 py-2 px-4',
        lg: 'h-11 px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)

const Button = forwardRef(({ 
  className, 
  variant, 
  size, 
  asChild,
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  children,
  ...props 
}, ref) => {
  // Handle the case where the button is rendered as a child component (like Link)
  const Comp = asChild ? props.as || 'div' : 'button'
  const buttonProps = asChild ? {} : props

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      disabled={isLoading || props.disabled}
      aria-disabled={isLoading || props.disabled}
      {...buttonProps}
    >
      {isLoading && (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
      )}
      {!isLoading && leftIcon && (
        <span className="mr-2" aria-hidden="true">{leftIcon}</span>
      )}
      {isLoading && loadingText ? loadingText : children}
      {!isLoading && rightIcon && (
        <span className="ml-2" aria-hidden="true">{rightIcon}</span>
      )}
    </Comp>
  )
})

Button.displayName = 'Button'

export default Button
