'use client'
import { useState } from 'react'

export default function Home() {
  const [isArabic, setIsArabic] = useState(false)
  const dir = isArabic ? 'rtl' : 'ltr'

  return (
    <div className="min-h-screen bg-zinc-50" dir={dir}>
      {/* Language Toggle */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        {isArabic && (
          <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs rounded-full">
            Arabic copy coming soon
          </span>
        )}
        <button
          onClick={() => setIsArabic(!isArabic)}
          className="px-4 py-2 bg-white border border-zinc-300 rounded-full text-sm font-medium hover:bg-zinc-100 transition"
        >
          {isArabic ? 'EN' : 'AR'}
        </button>
      </div>

      {/* Hero Section */}
      <section className="px-6 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="inline-block px-3 py-1 bg-zinc-200 text-zinc-800 text-sm font-medium rounded-full mb-6">
              Heritage & Craft
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 mb-6 leading-tight">
              Source authentic Japanese craft — curated, verified, and presented for discerning clients.
            </h1>
            <p className="text-lg text-zinc-600 mb-8">
              We curate heritage objects and artisanal works from Japan, confirm provenance, and deliver with premium presentation for collectors, hospitality, and VIP gifting.
            </p>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="px-4 py-2 bg-white border border-zinc-300 rounded-full text-sm">Provenance-focused</span>
              <span className="px-4 py-2 bg-white border border-zinc-300 rounded-full text-sm">Museum-grade handling</span>
              <span className="px-4 py-2 bg-white border border-zinc-300 rounded-full text-sm">Discreet delivery</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a href="#consult" className="px-6 py-3 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition">
                Request consultation
              </a>
              <a href="#how-it-works" className="px-6 py-3 bg-white border border-zinc-300 text-zinc-900 rounded-full font-medium hover:bg-zinc-100 transition">
                How it works
              </a>
            </div>
          </div>

          {/* What We Curate Box */}
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-zinc-900 mb-4">What we curate</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Ceramics', 'Lacquerware', 'Textiles', 'Metalwork', 'Tea utensils', 'Art editions'].map(item => (
                <span key={item} className="px-4 py-2 bg-zinc-100 text-zinc-800 rounded-full text-sm">
                  {item}
                </span>
              ))}
            </div>
            <p className="text-sm text-zinc-600">
              You share intent and constraints. We curate → verify → package → deliver quietly.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: 'Ceramics & pottery', desc: 'Kiln-sourced pieces, limited runs, provenance-first selection.' },
            { title: 'Lacquer & woodcraft', desc: 'Premium finishes, careful handling, presentation-ready packaging.' },
            { title: 'Textiles & kimono', desc: 'Heritage fabrics, accessories, and bespoke sourcing.' },
            { title: 'Tea & ritual objects', desc: 'Tea utensils and functional art for collectors and hospitality.' }
          ].map((cat, i) => (
            <div key={i} className="bg-white border border-zinc-300 rounded-3xl p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-bold text-zinc-900 mb-3">{cat.title}</h3>
              <p className="text-sm text-zinc-600 mb-4">{cat.desc}</p>
              <a href="#consult" className="text-sm font-medium text-zinc-900 hover:underline">
                Request curation {isArabic ? '' : '→'}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Case Examples */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-zinc-900 mb-4">Collector ceramics set</h3>
            <ul className="space-y-2 mb-4 text-zinc-700">
              <li>• Kiln provenance checks</li>
              <li>• Condition + packing</li>
            </ul>
            <p className="text-sm text-zinc-600">
              <strong>Outcome:</strong> Delivered with milestone updates
            </p>
          </div>
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-zinc-900 mb-4">Hotel lobby craft selection</h3>
            <ul className="space-y-2 mb-4 text-zinc-700">
              <li>• Curated shortlist</li>
              <li>• Presentation alignment</li>
            </ul>
            <p className="text-sm text-zinc-600">
              <strong>Outcome:</strong> Discreet delivery to destination
            </p>
          </div>
        </div>
      </section>

      {/* Problem → Solution */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-zinc-100 border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-zinc-900 mb-3">Problem</h3>
            <p className="text-zinc-700">
              Authentic craft is hard to verify, fragile to ship, and difficult to source discreetly from abroad.
            </p>
          </div>
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-zinc-900 mb-3">Solution</h3>
            <p className="text-zinc-700">
              We curate inside Japan, confirm provenance, manage protective packaging, and coordinate reliable delivery with updates.
            </p>
          </div>
        </div>

        {/* Inline CTA */}
        <div className="bg-zinc-900 text-white rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-3">Need a curated selection this week?</h3>
          <p className="text-zinc-300 mb-6">
            Send category, aesthetic preference, budget range, destination, and deadline. We reply with feasibility and next steps.
          </p>
          <a href="#consult" className="inline-block px-6 py-3 bg-white text-zinc-900 rounded-full font-medium hover:bg-zinc-100 transition">
            Request consultation
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-12 text-center">How it works</h2>
        <div className="space-y-6">
          {[
            { num: '1', title: 'Intake', desc: 'Brief your taste + purpose' },
            { num: '2', title: 'Curate', desc: 'Shortlist options inside Japan' },
            { num: '3', title: 'Verify', desc: 'Provenance + condition checks' },
            { num: '4', title: 'Secure', desc: 'Acquisition + careful handling' },
            { num: '5', title: 'Prepare', desc: 'Museum-grade packaging' },
            { num: '6', title: 'Deliver', desc: 'Shipping + milestone updates' }
          ].map((step) => (
            <div key={step.num} className="flex items-start gap-6 bg-white border border-zinc-300 rounded-3xl p-6">
              <div className="flex-shrink-0 w-12 h-12 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold">
                {step.num}
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 mb-1">{step.title}</h3>
                <p className="text-zinc-600">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-12 text-center">Pricing</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-zinc-900 mb-4">Selection</h3>
            <ul className="space-y-2 mb-6 text-zinc-700">
              <li>• Curated shortlist</li>
              <li>• Basic provenance check</li>
              <li>• Standard packaging</li>
            </ul>
            <a href="#consult" className="block text-center px-6 py-3 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition">
              Request consultation
            </a>
          </div>
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-zinc-900 mb-4">Priority</h3>
            <ul className="space-y-2 mb-6 text-zinc-700">
              <li>• Expedited sourcing</li>
              <li>• Full provenance report</li>
              <li>• Premium packaging</li>
            </ul>
            <a href="#consult" className="block text-center px-6 py-3 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition">
              Request consultation
            </a>
          </div>
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-zinc-900 mb-4">Concierge</h3>
            <ul className="space-y-2 mb-6 text-zinc-700">
              <li>• White-glove service</li>
              <li>• Museum-grade handling</li>
              <li>• Milestone updates</li>
            </ul>
            <a href="#consult" className="block text-center px-6 py-3 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition">
              Request consultation
            </a>
          </div>
        </div>
        <p className="text-sm text-zinc-600 text-center">
          Final fees depend on category, rarity, destination, and urgency.
        </p>
      </section>

      {/* Trust Layer */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: 'Provenance & authenticity', desc: 'Verified sourcing and documentation' },
            { title: 'Handling & packaging', desc: 'Museum-grade protection and presentation' },
            { title: 'Discretion', desc: 'Quiet execution and secure delivery' },
            { title: 'Execution updates', desc: 'Milestone tracking and communication' }
          ].map((trust, i) => (
            <div key={i} className="bg-white border border-zinc-300 rounded-3xl p-6">
              <h3 className="text-lg font-bold text-zinc-900 mb-2">{trust.title}</h3>
              <p className="text-sm text-zinc-600">{trust.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-12 text-center">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-zinc-900 mb-3">How do you verify provenance?</h3>
            <p className="text-zinc-700">
              We work with trusted galleries, artisans, and auction houses in Japan, and conduct condition checks and documentation reviews before acquisition.
            </p>
          </div>
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-zinc-900 mb-3">Can you handle fragile items safely?</h3>
            <p className="text-zinc-700">
              Yes. We use museum-grade packaging materials and coordinate with specialized carriers experienced in handling delicate art and craft objects.
            </p>
          </div>
          <div className="bg-white border border-zinc-300 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-zinc-900 mb-3">What's the typical timeline?</h3>
            <p className="text-zinc-700">
              Standard projects take 2-4 weeks from intake to delivery. Priority and concierge tiers can expedite to 1-2 weeks depending on availability and destination.
            </p>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consult" className="px-6 py-16 max-w-3xl mx-auto">
        <div className="bg-white border border-zinc-300 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-zinc-900 mb-6">Request consultation</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-zinc-900 mb-2">Name</label>
              <input
                type="text"
                dir="ltr"
                className="w-full px-4 py-3 border border-zinc-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-900 mb-2">Email / WhatsApp</label>
              <input
                type="text"
                dir="ltr"
                className="w-full px-4 py-3 border border-zinc-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="your@email.com or +123456789"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-900 mb-2">Request</label>
              <textarea
                dir="ltr"
                rows={5}
                className="w-full px-4 py-3 border border-zinc-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="Describe your needs: category, aesthetic, budget range, destination, deadline..."
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition"
            >
              Send request
            </button>
            <div className="text-center">
              <a href="#how-it-works" className="text-sm text-zinc-600 hover:underline">
                How it works
              </a>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-zinc-300">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-lg font-bold text-zinc-900 mb-2">Japan Premium — Heritage & Craft</h3>
          <p className="text-sm text-zinc-600 mb-4">Tokyo · London · Dubai</p>
          <p className="text-xs text-zinc-500">© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  )
}
