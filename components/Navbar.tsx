'use client'

import React from 'react'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-transparent">
      <div className="flex flex-col items-center justify-center font-outfit leading-none shrink-0 cursor-pointer">
        <span id="nav-logo-text" className="text-sm md:text-xl font-light tracking-[0.2em] text-foreground">
          QwakUp
        </span>
        <span id="nav-logo-text2" className="text-[0.3em] font-light tracking-[0.3em] text-foreground/60 uppercase mt-1">
          INTERIOR STUDIO
        </span>
      </div>
      <div className="flex items-center gap-6">
        <a href="/contact" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">Contact</a>
      </div>
    </nav>
  )
}
