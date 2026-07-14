'use client'

import React, { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textContainerRef = useRef<HTMLDivElement>(null)
  const logoTextRef = useRef<HTMLSpanElement>(null)
  const subtitleRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    // Exact GSAP match from the real website: 
    // The giant "QwakUp" text scales down to 0.1042 and moves into the top-left navbar.
    // The opacity of the subtitle fades out to 0.
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1, // Smooth scrub
      }
    })

    // To prevent hardcoded px values from breaking on different screen sizes, 
    // we use viewport relative units (vw/vh) for the movement, or xPercent/yPercent.
    tl.to(textContainerRef.current, {
      scale: 0.15, // Approx scale to fit navbar
      xPercent: -45, // Move left
      yPercent: -40, // Move up
      ease: 'none',
      transformOrigin: 'center center'
    }, 0)

    tl.to(subtitleRef.current, {
      opacity: 0,
      ease: 'none'
    }, 0)

  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/Living 2-DHkwmL7G.jpg" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10" />
      </div>

      <div className="fixed inset-0 z-40 flex items-center justify-center pointer-events-none">
        <div ref={textContainerRef} className="flex flex-col items-center justify-center text-[12vw] font-light text-white leading-none font-outfit will-change-transform mt-20">
          <span ref={logoTextRef} className="tracking-[0.2em] whitespace-nowrap">QwakUp</span>
          <span ref={subtitleRef} className="text-[0.25em] tracking-[0.4em] text-white/70 uppercase mt-4">INTERIOR STUDIO</span>
        </div>
      </div>
    </section>
  )
}
