"use client"

import { useState, useEffect } from "react"
import { Gauge } from "./gauge"
import { useCountUp } from "@/hooks/use-count-up"

interface Stat {
  imagesrc: string
  value: number
  maxValue: number
  displayValue: string
  typeOfincrease: string
  color: string
  backgroundColor: string
}

interface StatCardProps {
  stat: Stat
  isExiting: boolean
  statKey: number
}

function StatCard({ stat, isExiting, statKey }: StatCardProps) {
  // Use statKey to force re-render and restart animation
  const countUpValue = useCountUp(stat.value, 2000, 0)
  
  return (
    <div 
      key={statKey}
      className={`relative flex-1 flex flex-col items-center transition-all duration-700 ease-in-out ${
        isExiting 
          ? 'opacity-0 -translate-x-20' 
          : 'opacity-100 translate-x-0'
      }`}
    >
      <div 
        className={`relative z-10 flex items-center justify-center transition-all duration-700 ease-in-out ${
          isExiting ? 'opacity-0 -translate-x-20' : 'opacity-100 translate-x-0'
        }`}
      >
        <img 
          src={stat.imagesrc} 
          alt="Professional" 
          className="rounded-lg max-w-[80%] object-cover relative left-6" 
        />
        <div className="absolute -bottom-0 left-4 w-[95%] h-[50%] bg-teal-400 rounded-full opacity-60 -z-10" />
      </div>

      {/* Dynamic Gauge Component */}
      <div 
        className={`relative -top-17 -left-55 z-10 transition-all duration-700 ease-in-out ${
          isExiting ? 'opacity-0 -translate-x-20' : 'opacity-100 translate-x-0'
        }`}
      >
        <Gauge 
          key={statKey}
          value={stat.value}
          maxValue={stat.maxValue}
          color={stat.color}
          backgroundColor={stat.backgroundColor}
          className="w-[200px]"
        />
      </div>

      {/* Stat Display */}
      <div 
        className={`relative -top-20 -left-23 p-6 max-w-lg flex flex-row w-full gap-6 items-center transition-all duration-700 ease-in-out ${
          isExiting ? 'opacity-0 -translate-x-20' : 'opacity-100 translate-x-0'
        }`}
      >
        <div className="text-6xl">{countUpValue}%</div>
        <div className="text-xl text-gray-600">{stat.typeOfincrease}</div>
      </div>
    </div>
  )
}

export function ValueProposition() {
  const [currentStatIndex, setCurrentStatIndex] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  
  const stats: Stat[] = [
    {
      imagesrc: "/professional-woman-with-arms-crossed-smiling-removebg-preview.png",
      value: 4000,
      maxValue: 4500,
      displayValue: "4000%",
      typeOfincrease: "Increase in editorial mentions",
      color: "#b627a1",
      backgroundColor: "#f0d4ec"
    },
    {
      imagesrc: "/professional-woman-with-arms-crossed-smiling-removebg-preview.png",
      value: 80,
      maxValue: 100,
      displayValue: "80%",
      typeOfincrease: "Customer satisfaction rate",
      color: "#10b981",
      backgroundColor: "#d1fae5"
    },
    {
      imagesrc: "/professional-woman-with-arms-crossed-smiling-removebg-preview.png",
      value: 200,
      maxValue: 250,
      displayValue: "200%",
      typeOfincrease: "Return on investment (ROI)",
      color: "#3b82f6",
      backgroundColor: "#dbeafe"
    },
  ]

  // Auto-rotate stats every 4 seconds (2s display + 2s for animation)
  useEffect(() => {
    const interval = setInterval(() => {
      // Start exit animation
      setIsExiting(true)
      
      // After animation completes, change to next stat
      setTimeout(() => {
        setCurrentStatIndex((prev) => (prev + 1) % stats.length)
        setIsExiting(false)
      }, 700) // Match the transition duration
    }, 4000) // Change every 4 seconds

    return () => clearInterval(interval)
  }, [stats.length])

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-normal leading-[130%] tracking-[-0.02em] text-[44px] text-center text-gray-800 mb-16">
          We empower businesses to be insight-driven
        </h2>

        <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
          <div className="flex flex-col gap-8 flex-1">
            <div>
              <h3 className="text-xl font-bold mb-3">Activating the power of data</h3>
              <p className="text-gray-600 leading-relaxed">
                We have the most robust dataset across media, social and consumer trends, but it&apos;s what you do with it that matters. With powerful AI we turn that data into insight you can act on.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Making insights accessible</h3>
              <p className="text-gray-600 leading-relaxed">
                Our tools empower your teams to be insight pros. So everyone, from your PR manager to your marketing director, can confidently uncover insights that drive strategy.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Redefining PR &amp; marketing impact</h3>
              <p className="text-gray-600 leading-relaxed">
                To measure success you need 360° reporting for a full view of your strategy at work. Our suite coupled with expert services provides global analysis of your efforts.
              </p>
            </div>
          </div>

          <StatCard 
            stat={stats[currentStatIndex]} 
            isExiting={isExiting} 
            statKey={currentStatIndex}
          />
        </div>
      </div>
    </section>
  )
}
