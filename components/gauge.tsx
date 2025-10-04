"use client"

import { useEffect, useState } from "react"

interface GaugeProps {
  value: number
  maxValue: number
  color?: string
  backgroundColor?: string
  className?: string
}

export function Gauge({ 
  value, 
  maxValue, 
  color = "#b627a1", 
  backgroundColor = "#f0d4ec",
  className = "" 
}: GaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0)
  
  // Calculate percentage
  const percentage = Math.min((value / maxValue) * 100, 100)
  
  // SVG circle calculations for a semi-circle arc
  const radius = 80
  const circumference = 2 * Math.PI * radius
  const arcLength = circumference / 2 // Half circle (180 degrees)
  
  // Calculate the offset for the progress arc based on animated percentage
  const progressOffset = arcLength - (arcLength * animatedValue) / 100
  
  useEffect(() => {
    // Animate the gauge on mount
    const timer = setTimeout(() => {
      setAnimatedValue(percentage)
    }, 100)
    
    return () => clearTimeout(timer)
  }, [percentage])
  
  return (
    <div className={`gauge w-[200px] ${className}`}>
      <svg 
        viewBox="0 0 200 110" 
        className="w-full h-full overflow-visible"
      >
        {/* Background arc */}
        <circle 
          cx="100" 
          cy="100" 
          r={radius} 
          fill="none" 
          stroke={backgroundColor}
          strokeWidth="30"
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
          transform="rotate(180 100 100)"
        />
        
        {/* Progress arc with animation */}
        <circle 
          cx="100" 
          cy="100" 
          r={radius} 
          fill="none" 
          stroke={color}
          strokeWidth="30"
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeDashoffset={progressOffset}
          transform="rotate(180 100 100)"
          style={{
            transition: "stroke-dashoffset 1.5s ease-out"
          }}
        />
      </svg>
    </div>
  )
}
