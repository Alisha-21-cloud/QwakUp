export default function FooterRaw() {
  return (
    <footer className="py-12 border-t border-white/10 mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col text-center md:text-left leading-none font-outfit">
            <span className="text-xl font-light tracking-[0.2em] uppercase">QwakUp</span>
            <span className="text-[0.5em] tracking-[0.3em] uppercase opacity-60">Interior Studio</span>
          </div>
          <div className="flex items-center gap-6 text-sm opacity-80">
            <a href="/contact" className="hover:text-primary transition-colors">Contact</a>
            <a href="/portfolio" className="hover:text-primary transition-colors">Portfolio</a>
            <a href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</a>
          </div>
          <p className="text-xs opacity-50">&copy; {new Date().getFullYear()} QwakUP | All rights reserved</p>
        </div>
      </div>
    </footer>
  )
}