import { useEffect, useState } from "react"

export function useCountUp(
  end: number,
  duration: number = 2000,
  start: number = 0
) {
  const [count, setCount] = useState(start)

  useEffect(() => {
    // Reset to start value when end changes
    setCount(start)
    
    let startTime: number | null = null
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const currentCount = Math.floor(start + (end - start) * easeOut)

      setCount(currentCount)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    // Small delay to ensure reset is visible
    const timeout = setTimeout(() => {
      animationFrame = requestAnimationFrame(animate)
    }, 50)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
      clearTimeout(timeout)
    }
  }, [end, duration, start])

  return count
}
