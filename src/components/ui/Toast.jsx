import { useState, useEffect, forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

const toastVariants = cva(
  'fixed flex items-center w-full max-w-sm rounded-lg shadow-lg border p-4 transition-all duration-300 ease-in-out',
  {
    variants: {
      variant: {
        default: 'bg-white border-border',
        success: 'bg-green-50 border-green-200',
        error: 'bg-red-50 border-red-200',
        warning: 'bg-yellow-50 border-yellow-200',
        info: 'bg-blue-50 border-blue-200',
      },
      position: {
        'top-right': 'top-4 right-4',
        'top-left': 'top-4 left-4',
        'bottom-right': 'bottom-4 right-4',
        'bottom-left': 'bottom-4 left-4',
        'top-center': 'top-4 left-1/2 -translate-x-1/2',
        'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
      },
      visibility: {
        visible: 'opacity-100 translate-y-0',
        hidden: 'opacity-0 translate-y-2',
      }
    },
    defaultVariants: {
      variant: 'default',
      position: 'top-right',
      visibility: 'hidden',
    },
  }
)

const getIcon = (variant) => {
  switch (variant) {
    case 'success':
      return <CheckCircle className="h-5 w-5 text-green-500" aria-hidden="true" />
    case 'error':
      return <AlertCircle className="h-5 w-5 text-red-500" aria-hidden="true" />
    case 'warning':
      return <AlertTriangle className="h-5 w-5 text-yellow-500" aria-hidden="true" />
    case 'info':
      return <Info className="h-5 w-5 text-blue-500" aria-hidden="true" />
    default:
      return null
  }
}

const Toast = forwardRef(({ 
  className, 
  variant = 'default', 
  position = 'top-right',
  title,
  description,
  duration = 5000,
  onClose,
  isVisible = false,
  ...props 
}, ref) => {
  const [visibility, setVisibility] = useState(isVisible ? 'visible' : 'hidden')
  
  useEffect(() => {
    if (isVisible) {
      setVisibility('visible')
      
      if (duration !== Infinity) {
        const timer = setTimeout(() => {
          setVisibility('hidden')
          setTimeout(() => {
            onClose && onClose()
          }, 300) // Wait for animation to complete
        }, duration)
        
        return () => clearTimeout(timer)
      }
    } else {
      setVisibility('hidden')
    }
  }, [isVisible, duration, onClose])
  
  const handleClose = () => {
    setVisibility('hidden')
    setTimeout(() => {
      onClose && onClose()
    }, 300) // Wait for animation to complete
  }
  
  const icon = getIcon(variant)
  
  return (
    <div
      className={cn(toastVariants({ variant, position, visibility, className }))}
      role="alert"
      aria-live="assertive"
      ref={ref}
      {...props}
    >
      {icon && (
        <div className="flex-shrink-0 mr-3">
          {icon}
        </div>
      )}
      
      <div className="flex-1 mr-2">
        {title && (
          <h3 className="font-medium text-sm">
            {title}
          </h3>
        )}
        {description && (
          <div className="text-sm mt-1 text-gray-600">
            {description}
          </div>
        )}
      </div>
      
      <button
        type="button"
        className="flex-shrink-0 ml-auto text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary rounded"
        onClick={handleClose}
        aria-label="Close"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
})

Toast.displayName = 'Toast'

export default Toast

// Toast Container Component
export const ToastContainer = ({ children }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex flex-col items-end p-4 gap-2">
      {children}
    </div>
  )
}

// Toast Context for managing toasts
export const createToast = (setToasts, toast) => {
  const id = Math.random().toString(36).substring(2, 9)
  setToasts(prev => [...prev, { id, ...toast }])
  
  // Auto-remove toast after duration
  if (toast.duration !== Infinity) {
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, toast.duration + 300) // Add animation duration
  }
  
  return id
}

export const removeToast = (setToasts, id) => {
  setToasts(prev => prev.filter(t => t.id !== id))
}

