import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/utils'

const Tooltip = ({
  children,
  content,
  position = 'top',
  delay = 300,
  className,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 })
  const triggerRef = useRef(null)
  const tooltipRef = useRef(null)
  const timeoutRef = useRef(null)
  
  // Calculate tooltip position based on trigger element
  const calculatePosition = () => {
    if (!triggerRef.current || !tooltipRef.current) return
    
    const triggerRect = triggerRef.current.getBoundingClientRect()
    const tooltipRect = tooltipRef.current.getBoundingClientRect()
    
    const scrollTop = window.scrollY || document.documentElement.scrollTop
    const scrollLeft = window.scrollX || document.documentElement.scrollLeft
    
    let top = 0
    let left = 0
    
    switch (position) {
      case 'top':
        top = triggerRect.top + scrollTop - tooltipRect.height - 8
        left = triggerRect.left + scrollLeft + (triggerRect.width / 2) - (tooltipRect.width / 2)
        break
      case 'bottom':
        top = triggerRect.bottom + scrollTop + 8
        left = triggerRect.left + scrollLeft + (triggerRect.width / 2) - (tooltipRect.width / 2)
        break
      case 'left':
        top = triggerRect.top + scrollTop + (triggerRect.height / 2) - (tooltipRect.height / 2)
        left = triggerRect.left + scrollLeft - tooltipRect.width - 8
        break
      case 'right':
        top = triggerRect.top + scrollTop + (triggerRect.height / 2) - (tooltipRect.height / 2)
        left = triggerRect.right + scrollLeft + 8
        break
      default:
        top = triggerRect.top + scrollTop - tooltipRect.height - 8
        left = triggerRect.left + scrollLeft + (triggerRect.width / 2) - (tooltipRect.width / 2)
    }
    
    // Ensure tooltip stays within viewport
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    
    // Adjust horizontal position
    if (left < 10) {
      left = 10
    } else if (left + tooltipRect.width > viewportWidth - 10) {
      left = viewportWidth - tooltipRect.width - 10
    }
    
    // Adjust vertical position
    if (top < 10) {
      // If tooltip would go off the top, flip to bottom
      if (position === 'top') {
        top = triggerRect.bottom + scrollTop + 8
      } else {
        top = 10
      }
    } else if (top + tooltipRect.height > viewportHeight + scrollTop - 10) {
      // If tooltip would go off the bottom, flip to top
      if (position === 'bottom') {
        top = triggerRect.top + scrollTop - tooltipRect.height - 8
      } else {
        top = viewportHeight + scrollTop - tooltipRect.height - 10
      }
    }
    
    setTooltipPosition({ top, left })
  }
  
  // Handle mouse enter
  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true)
      // Calculate position after tooltip is visible
      setTimeout(calculatePosition, 0)
    }, delay)
  }
  
  // Handle mouse leave
  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsVisible(false)
  }
  
  // Handle focus
  const handleFocus = () => {
    setIsVisible(true)
    // Calculate position after tooltip is visible
    setTimeout(calculatePosition, 0)
  }
  
  // Handle blur
  const handleBlur = () => {
    setIsVisible(false)
  }
  
  // Update position on window resize
  useEffect(() => {
    if (isVisible) {
      window.addEventListener('resize', calculatePosition)
      window.addEventListener('scroll', calculatePosition)
      
      return () => {
        window.removeEventListener('resize', calculatePosition)
        window.removeEventListener('scroll', calculatePosition)
      }
    }
  }, [isVisible])
  
  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])
  
  // Get tooltip arrow position class
  const getArrowClass = () => {
    switch (position) {
      case 'top': return 'bottom-0 left-1/2 -translate-x-1/2 translate-y-full border-t-gray-800 border-l-transparent border-r-transparent border-b-transparent'
      case 'bottom': return 'top-0 left-1/2 -translate-x-1/2 -translate-y-full border-b-gray-800 border-l-transparent border-r-transparent border-t-transparent'
      case 'left': return 'right-0 top-1/2 translate-x-full -translate-y-1/2 border-l-gray-800 border-t-transparent border-b-transparent border-r-transparent'
      case 'right': return 'left-0 top-1/2 -translate-x-full -translate-y-1/2 border-r-gray-800 border-t-transparent border-b-transparent border-l-transparent'
      default: return 'bottom-0 left-1/2 -translate-x-1/2 translate-y-full border-t-gray-800 border-l-transparent border-r-transparent border-b-transparent'
    }
  }
  
  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="inline-block"
      >
        {children}
      </div>
      
      {isVisible && typeof document !== 'undefined' && createPortal(
        <div
          ref={tooltipRef}
          role="tooltip"
          className={cn(
            "fixed z-50 px-2 py-1 text-xs font-medium text-white bg-gray-800 dark:bg-gray-900 rounded shadow-lg max-w-xs pointer-events-none",
            className
          )}
          style={{
            top: `${tooltipPosition.top}px`,
            left: `${tooltipPosition.left}px`
          }}
          {...props}
        >
          {content}
          <div 
            className={cn(
              "absolute w-0 h-0 border-4",
              getArrowClass()
            )}
          />
        </div>,
        document.body
      )}
    </>
  )
}

export default Tooltip

