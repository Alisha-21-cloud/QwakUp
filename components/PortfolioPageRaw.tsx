export default function PortfolioPageRaw() {
  return (
    <div className="container mx-auto px-6 py-24">
      <h1 className="text-4xl font-light mb-8">Our Portfolio</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="aspect-video bg-white/10" />
        <div className="aspect-video bg-white/10" />
        <div className="aspect-video bg-white/10" />
        <div className="aspect-video bg-white/10" />
      </div>
    </div>
  )
}