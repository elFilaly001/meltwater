"use client"

import { Button } from "@/components/ui/button"
import React, { useState, useEffect } from "react"

export function HeroSection() {
  const lastTitleWord = ["brand.", "competitors.", "audience.", "industry."];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // Start fade out
      setIsVisible(false);
      
      // Wait for fade out to complete, then change word
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % lastTitleWord.length);
        // Start fade in
        setIsVisible(true);
      }, 300); // This should match the CSS transition duration
    }, 3000); // Total cycle time

    return () => clearInterval(interval);
  }, [lastTitleWord.length]);

  return (
    <section className="pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
              Gain deeper visibility
              <br />
              into your{" "}
              <span className="relative inline-block">
                <span 
                  className={`transition-all duration-300 ease-in-out inline-block ${
                    isVisible 
                      ? 'opacity-100 transform translate-y-0 blur-0' 
                      : 'opacity-0 transform -translate-y-2 blur-sm'
                  }`}
                >
                  <span className="text-teal-500">{lastTitleWord[currentIndex].slice(0, -1)}</span>
                  <span className="text-black">.</span>
                </span>
              </span>
            </h1>
            <Button className="bg-black hover:bg-gray-800 text-white rounded-full px-8 py-6 text-sm">
              <span className="mr-2">◆</span> REQUEST DEMO
            </Button>
          </div>

          <div className="relative">
            <div className="relative z-10">
              {/* Teal abstract shape with subtle animation */}
              <svg viewBox="0 0 400 350" className="w-full h-auto">
                <defs>
                  <linearGradient id="tealGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient id="tealGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
                <g className="animate-pulse">
                  <path
                    d="M 50 280 Q 80 100, 200 80 Q 320 60, 350 180 Q 380 300, 280 320 Q 180 340, 120 280 Q 60 220, 50 280 Z"
                    fill="url(#tealGradient1)"
                  />
                  <path
                    d="M 200 50 Q 280 40, 320 100 Q 360 160, 340 220 Q 320 280, 260 300 Q 200 320, 180 260 Q 160 200, 200 50 Z"
                    fill="url(#tealGradient2)"
                  />
                </g>
              </svg>

              {/* UI Mockup overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72">
                <div className="bg-white rounded-lg shadow-2xl p-4 transform hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                    <span className="text-xs font-semibold">Influencer Data</span>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 hover:bg-gray-50 rounded p-1 transition-colors">
                      <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-orange-400 rounded" />
                      <div className="text-xs">Trending content</div>
                    </div>
                    <div className="flex items-center gap-2 hover:bg-gray-50 rounded p-1 transition-colors">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-400 rounded" />
                      <div className="text-xs">Top performers</div>
                    </div>
                    <div className="flex items-center gap-2 hover:bg-gray-50 rounded p-1 transition-colors">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded" />
                      <div className="text-xs">Audience insights</div>
                    </div>
                  </div>

                  <div className="bg-teal-50 rounded p-3 mb-2">
                    <div className="text-xs font-semibold mb-1">Mentions Trend</div>
                    <div className="h-12 flex items-end gap-1">
                      {[40, 60, 45, 80, 65, 90, 75].map((height, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-teal-400 rounded-t transition-all duration-500 hover:bg-teal-500" 
                          style={{ 
                            height: `${height}%`,
                            animationDelay: `${i * 100}ms` 
                          }} 
                        />
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-2 text-xs">
                    <div className="font-semibold mb-1">Hi, how can I help?</div>
                    <div className="text-gray-600">Ask anything about your brand performance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}