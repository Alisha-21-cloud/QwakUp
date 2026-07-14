'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let currentProgress = 0
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 10) + 5
      if (currentProgress > 100) currentProgress = 100
      setProgress(currentProgress)
      
      if (currentProgress === 100) {
        clearInterval(interval)
        setTimeout(() => setLoading(false), 800) // Hold at 100% for a moment
      }
    }, 100)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div 
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-[#0a0a0a] flex flex-col items-center justify-center font-outfit"
        >
          {/* Main Logo Container */}
          <div className="flex flex-col items-center justify-center leading-none overflow-hidden h-[10vh]">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <span className="text-3xl md:text-5xl font-light tracking-[0.2em] text-white">
                QwakUp
              </span>
              <span className="text-[0.4em] tracking-[0.3em] text-white/60 uppercase mt-2">
                INTERIOR STUDIO
              </span>
            </motion.div>
          </div>

          {/* Progress Percentage */}
          <div className="absolute bottom-12 flex flex-col items-center">
            <span className="text-white/80 font-light text-xl tracking-widest tabular-nums">
              {progress}%
            </span>
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  )
}
