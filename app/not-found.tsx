'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function NotFound() {
  const [glitch, setGlitch] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 200)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[#110000] text-[#ff3333] flex flex-col items-center justify-center font-outfit relative overflow-hidden selection:bg-[#ff0000] selection:text-white">
      {/* Revolutionary Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ff0000] via-[#110000] to-[#110000]" />
      
      {/* Animated Stars */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 opacity-30 text-6xl"
      >
        ★
      </motion.div>
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20 opacity-30 text-6xl"
      >
        ★
      </motion.div>

      <div className="z-10 flex flex-col items-center text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`text-8xl md:text-[150px] font-black tracking-tighter leading-none ${glitch ? 'translate-x-2 -translate-y-1' : ''}`}
        >
          404
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="my-8 relative"
        >
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-widest text-white drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]">
            QwakUp
          </h2>
          <div className="h-1 w-full bg-[#ff0000] mt-2 shadow-[0_0_15px_#ff0000]" />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl font-light text-white/80 max-w-lg mb-12 uppercase tracking-wide"
        >
          The page you seek has been seized by the revolution. It is no longer available to the public.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link 
            href="/"
            className="group relative px-8 py-4 bg-transparent border-2 border-[#ff0000] overflow-hidden flex items-center justify-center transition-all hover:bg-[#ff0000]"
          >
            <div className="absolute inset-0 w-0 bg-[#ff0000] transition-all duration-300 ease-out group-hover:w-full" />
            <span className="relative z-10 text-white font-bold tracking-widest uppercase flex items-center gap-2">
              <span>★</span> Return to Base <span>★</span>
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
