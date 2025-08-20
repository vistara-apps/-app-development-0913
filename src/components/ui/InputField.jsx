import { forwardRef, useState } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'

const inputVariants = cva(
  'flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors',
  {
    variants: {
      variant: {
        default: '',
        withIcon: 'pl-10',
        withRightIcon: 'pr-10',
        withBothIcons: 'pl-10 pr-10',
        error: 'border-red-300 focus-visible:ring-red-500',
        success: 'border-green-300 focus-visible:ring-green-500',
        disabled: 'bg-muted cursor-not-allowed',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

const InputField = forwardRef(({ 
  className, 
  variant, 
  icon, 
  rightIcon,
  label,
  error,
  hint,
  id,
  type = 'text',
  required,
  ...props 
}, ref) => {
  const [showPassword, setShowPassword] = useState(false)
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`
  const errorId = `${inputId}-error`
  const hintId = `${inputId}-hint`
  
  // Determine the input type for password fields
  const inputType = type === 'password' && showPassword ? 'text' : type
  
  // Determine the variant based on icons and error state
  let inputVariant = variant
  if (error) {
    inputVariant = 'error'
  } else if (icon && rightIcon) {
    inputVariant = 'withBothIcons'
  } else if (icon) {
    inputVariant = 'withIcon'
  } else if (rightIcon || type === 'password') {
    inputVariant = 'withRightIcon'
  }

  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={inputId} 
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
            {icon}
          </div>
        )}
        
        <input
          id={inputId}
          className={cn(inputVariants({ variant: inputVariant, className }))}
          ref={ref}
          type={inputType}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error ? errorId : hint ? hintId : undefined
          }
          required={required}
          {...props}
        />
        
        {type === 'password' && (
          <button
            type="button"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none focus:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex="-1"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
        
        {rightIcon && type !== 'password' && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
            {rightIcon}
          </div>
        )}
        
        {error && !rightIcon && type !== 'password' && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500">
            <AlertCircle size={16} />
          </div>
        )}
      </div>
      
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
      
      {hint && !error && (
        <p id={hintId} className="mt-1 text-sm text-gray-500">
          {hint}
        </p>
      )}
    </div>
  )
})

InputField.displayName = 'InputField'

export default InputField
