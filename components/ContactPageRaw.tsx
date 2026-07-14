export default function ContactPageRaw() {
  return (
    <div className="container mx-auto px-6 py-24">
      <h1 className="text-4xl font-light mb-8">Contact Us</h1>
      <p className="text-lg opacity-80 mb-12">We would love to hear from you. Please fill out the form below.</p>
      <form className="space-y-6 max-w-2xl">
        <input className="w-full bg-transparent border border-white/20 p-4 outline-none" placeholder="Name" />
        <input className="w-full bg-transparent border border-white/20 p-4 outline-none" placeholder="Email" />
        <textarea className="w-full bg-transparent border border-white/20 p-4 outline-none h-32" placeholder="Message" />
        <button className="bg-white text-black px-8 py-4 uppercase tracking-widest text-sm hover:bg-gray-200">Send Message</button>
      </form>
    </div>
  )
}