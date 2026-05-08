'use client'

import { useState } from 'react'
import { Calendar, FileText, Users, Clock, CheckCircle2, ArrowRight, Star, Building2, ChevronRight, ChevronLeft, X, CreditCard, Download } from 'lucide-react'

// Icons as SVG components (inline to avoid dependency issues)
const VenueIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="12" fill="#fef3c7"/>
    <path d="M20 8L8 14V26L20 32L32 26V14L20 8Z" fill="#b45309" opacity="0.2"/>
    <path d="M20 8L8 14V26L20 32L32 26V14L20 8Z" stroke="#b45309" strokeWidth="2" strokeLinejoin="round"/>
    <circle cx="20" cy="20" r="4" fill="#b45309"/>
  </svg>
)

// Stripe-style icon component
const StripeIconEl = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M7.5 8.5L10 11L12.5 8.5M10 15V11M10 11V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

// NavBar
function NavBar() {
  const [scrolled] = useState(false)
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-surface/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-serif text-xl font-bold" style={{ color: 'var(--color-text)' }}>VenueSync</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: 'var(--color-muted)' }}>
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-3">
          <a href="#" className="text-sm px-4 py-2 rounded-lg hover:bg-primary-light transition-colors" style={{ color: 'var(--color-text)' }}>Login</a>
          <button className="text-sm bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg font-medium transition-colors">
            Start Free Trial
          </button>
        </div>
      </div>
    </nav>
  )
}

// Hero
function HeroSection() {
  return (
    <section className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm font-medium" style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
            <Calendar className="w-3.5 h-3.5" />
            Built for Solo Venue Operators
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ color: 'var(--color-text)' }}>
            Your venue.<br />
            <span style={{ color: 'var(--color-primary)' }}>Your bookings.</span><br />
            Finally simple.
          </h1>
          <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--color-muted)' }}>
            Stop managing bookings through email, WhatsApp, and spreadsheets. VenueSync gives solo venue operators the same powerful booking system the big venues use — at a price that makes sense.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-semibold text-base transition-colors">
              Start 14-Day Free Trial
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-center gap-2 border rounded-xl px-8 py-4 font-medium text-base transition-colors" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}>
              See a Demo
            </button>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex -space-x-2">
              {['MK', 'AP', 'JR', 'SL'].map((initials, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-semibold" style={{ background: `hsl(${30 + i * 20}, 70%, 60%)`, color: 'white', borderColor: 'var(--color-bg)' }}>{initials}</div>
              ))}
            </div>
            <div className="text-sm" style={{ color: 'var(--color-muted)' }}>
              <span className="font-semibold" style={{ color: 'var(--color-text)' }}>1,200+ venues</span> scheduled with VenueSync
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--color-surface)', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
            <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80" alt="Event venue" className="w-full h-72 object-cover" />
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>The Glasshouse Rooftop</span>
                <span className="badge" style={{ background: '#dcfce7', color: '#059669' }}>● Verified</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Hourly Rate', value: '$85/hr' },
                  { label: 'Min. Booking', value: '3 hours' },
                  { label: 'Capacity', value: '80 guests' },
                ].map(s => (
                  <div key={s.label} className="rounded-lg p-3 text-center" style={{ background: 'var(--color-bg)' }}>
                    <div className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>{s.value}</div>
                    <div className="text-xs" style={{ color: 'var(--color-muted)' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Problem / Solution
function ProblemSolution() {
  return (
    <section className="py-20 px-6" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--color-danger)' }}>The Old Way</div>
            <h3 className="font-serif text-2xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Venue management is a chaos tax</h3>
            <ul className="space-y-3">
              {[
                'Booking emails lost in inbox',
                'Double-booking because two calendars don\'t sync',
                'Chasing clients for deposits via WhatsApp',
                'Contracts sent as PDF attachments from 2019',
                'No visibility into which weekends are open',
                'Payment apps scattered across Venmo, CashApp, Stripe',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--color-muted)' }}>
                  <X className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-danger)' }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--color-success)' }}>The VenueSync Way</div>
            <h3 className="font-serif text-2xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>One tool. Everything organized.</h3>
            <ul className="space-y-3">
              {[
                'Live availability calendar — always accurate',
                'Instant double-booking protection',
                'Stripe deposit collection with automatic reminders',
                'Contracts generated and sent in 2 clicks',
                '90-day calendar view with one-click filters',
                'All payments in one Stripe dashboard',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--color-muted)' }}>
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-success)' }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

// Features
function FeaturesSection() {
  const features = [
    {
      icon: <Calendar className="w-5 h-5" />,
      title: 'Live Availability Calendar',
      desc: 'Month, week, and day views. Bookings appear instantly. No more double-booking or scheduling conflicts.',
      color: '#fef3c7',
      iconColor: '#b45309',
    },
    {
      icon: <CreditCard className="w-5 h-5" />,
      title: 'Stripe Deposit Collection',
      desc: 'Set your deposit percentage, send payment links automatically. Deposit confirmed? Booking locked in.',
      color: '#e0f2fe',
      iconColor: '#0284c7',
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: 'Contract Builder',
      desc: 'Auto-generate PDF contracts from booking details. Pre-filled with your T&Cs. Send in one click.',
      color: '#f0fdf4',
      iconColor: '#16a34a',
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: 'Client Records',
      desc: 'Track every client across all bookings. See repeat bookers, total spend, and personal notes.',
      color: '#fdf4ff',
      iconColor: '#9333ea',
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: 'Smart Pricing',
      desc: 'Set hourly and daily rates. Weekend premiums. Minimum booking windows. Fully customizable.',
      color: '#fff7ed',
      iconColor: '#ea580c',
    },
    {
      icon: <Download className="w-5 h-5" />,
      title: 'Export & Reporting',
      desc: 'Download booking history, revenue reports, and occupancy rates. Tax time? One click to export.',
      color: '#f0f9ff',
      iconColor: '#0369a1',
    },
  ]
  return (
    <section id="features" className="py-24 px-6" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Everything your venue actually needs</h2>
          <p className="text-lg" style={{ color: 'var(--color-muted)' }}>No catering modules. No banquet order forms. Just the tools that run your business.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="card p-6">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: f.color }}>
                <div style={{ color: f.iconColor }}>{f.icon}</div>
              </div>
              <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--color-text)' }}>{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Live Calendar Preview
function CalendarPreview() {
  const [currentMonth, setCurrentMonth] = useState('May 2026')
  const bookings = [
    { day: 6, name: 'Priya Kapoor', type: 'Birthday Party', color: '#fef3c7', textColor: '#92400e', deposit: true },
    { day: 10, name: 'Studio Norte', type: 'Photography', color: '#e0f2fe', textColor: '#0369a1', deposit: true },
    { day: 15, name: 'Lucas Ferreira', type: 'Intimate Concert', color: '#f0fdf4', textColor: '#166534', deposit: false },
    { day: 18, name: 'Emma Whitmore', type: 'Private Dinner', color: '#fdf4ff', textColor: '#6b21a8', deposit: true },
    { day: 22, name: 'Studio Norte', type: 'Photography', color: '#e0f2fe', textColor: '#0369a1', deposit: true },
    { day: 27, name: 'Noor Events', type: 'Engagement Party', color: '#fef3c7', textColor: '#92400e', deposit: true },
  ]
  const days = Array.from({ length: 35 }, (_, i) => i + 1 - 3)
  return (
    <section id="how-it-works" className="py-24 px-6" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Your booking calendar, finally under control</h2>
          <p className="text-lg" style={{ color: 'var(--color-muted)' }}>See everything at a glance. Click any date to create a booking.</p>
        </div>
        <div className="card p-8">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setCurrentMonth('April 2026')} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ChevronLeft className="w-4 h-4" style={{ color: 'var(--color-muted)' }} />
            </button>
            <h3 className="font-semibold">{currentMonth}</h3>
            <button onClick={() => setCurrentMonth('June 2026')} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ChevronRight className="w-4 h-4" style={{ color: 'var(--color-muted)' }} />
            </button>
          </div>
          <div className="cal-header">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="cal-day-header">{d}</div>
            ))}
          </div>
          <div className="cal-grid">
            {days.map(d => {
              const booking = bookings.find(b => b.day === d)
              return (
                <div key={d} className={`cal-cell ${d < 1 ? 'other-month' : ''} ${d === 8 ? 'today' : ''}`}>
                  <div className="cal-date">{d > 0 ? d : ''}</div>
                  {booking && (
                    <div className="booking-block mt-1" style={{ background: booking.color, color: booking.textColor }}>
                      {booking.name.split(' ')[0]}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <div className="mt-4 flex items-center gap-4">
            <span className="badge" style={{ background: '#fef3c7', color: '#92400e' }}>● Birthday</span>
            <span className="badge" style={{ background: '#e0f2fe', color: '#0369a1' }}>● Photography</span>
            <span className="badge" style={{ background: '#f0fdf4', color: '#166534' }}>● Concert/Dinner</span>
            <span className="text-xs ml-auto" style={{ color: 'var(--color-muted)' }}>Click any date to book</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Stats
function StatsSection() {
  const stats = [
    { value: '72,000+', label: 'Small event venues in the US alone' },
    { value: '$79-150', label: 'What competitors charge per month' },
    { value: '14 days', label: 'Free trial — no credit card required' },
    { value: '$29/mo', label: 'VenueSync — everything you need' },
  ]
  return (
    <section className="py-20 px-6" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-2xl md:text-3xl font-extrabold mb-2" style={{ color: 'var(--color-primary)' }}>{s.value}</div>
            <div className="text-sm" style={{ color: 'var(--color-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Testimonials
function TestimonialsSection() {
  const testimonials = [
    { name: 'Amara Osei', venue: 'Rooftop Garden, Atlanta', body: 'I was using Google Sheets and email threads to manage 3 venues. VenueSync brought everything together. Bookings are up 40% since I stopped double-booking.', rating: 5 },
    { name: 'Tom Reeves', venue: 'Photography Studio, Austin', body: 'The contract builder alone saves me 30 minutes per booking. My clients get a professional PDF the second I confirm. Game changer.', rating: 5 },
    { name: 'Sarah Kim', venue: 'Event Hall, Seattle', body: 'I was paying $99/month for software built for hotels. VenueSync does exactly what I need for a fraction of the price.', rating: 5 },
  ]
  return (
    <section className="py-24 px-6" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Venue operators love it</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card p-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-warning text-warning" />)}
              </div>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--color-muted)' }}>&ldquo;{t.body}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: 'var(--color-primary)' }}>{t.name[0]}</div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>{t.name}</div>
                  <div className="text-xs" style={{ color: 'var(--color-muted)' }}>{t.venue}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Pricing
function PricingSection() {
  return (
    <section id="pricing" className="py-24 px-6" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Honest pricing for solo operators</h2>
          <p className="text-lg" style={{ color: 'var(--color-muted)' }}>One plan. Everything included. No surprise add-ons.</p>
        </div>
        <div className="card overflow-hidden" style={{ maxWidth: 480, margin: '0 auto' }}>
          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-lg" style={{ color: 'var(--color-text)' }}>VenueSync Pro</span>
              <span className="badge" style={{ background: '#fef3c7', color: '#b45309' }}>Most Popular</span>
            </div>
            <div className="mb-1">
              <span className="text-4xl font-extrabold" style={{ color: 'var(--color-text)' }}>$29</span>
              <span className="text-muted">/month per venue</span>
            </div>
            <p className="text-sm mb-6" style={{ color: 'var(--color-muted)' }}>Billed monthly. Cancel anytime.</p>
            <ul className="space-y-3 mb-8">
              {[
                '1-5 venues included',
                'Unlimited bookings',
                'Live availability calendar',
                'Stripe deposit collection',
                'PDF contract builder',
                'Client management',
                'Smart pricing rules',
                'Email support',
              ].map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text)' }}>
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--color-success)' }} />{f}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-xl font-semibold text-base bg-primary hover:bg-primary-dark text-white transition-colors">
              Start 14-Day Free Trial
            </button>
            <p className="text-xs text-center mt-3" style={{ color: 'var(--color-muted)' }}>No credit card required during trial</p>
          </div>
          <div className="px-8 py-5 border-t" style={{ borderColor: 'var(--color-border)' }}>
            <p className="text-xs" style={{ color: 'var(--color-muted)' }}>
              Need more than 5 venues? <a href="#" className="font-semibold" style={{ color: 'var(--color-primary)' }}>Contact us</a> for the Agency plan at $79/month — unlimited venues.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// CTA
function CTASection() {
  return (
    <section className="py-24 px-6" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Your venue deserves better than a spreadsheet</h2>
        <p className="text-lg mb-10" style={{ color: 'var(--color-muted)' }}>Join 1,200+ venue operators who've cleaned up their booking chaos. 14 days free, no credit card.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-semibold transition-colors">
            Start Your Free Trial
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-12 px-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Building2 className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-serif text-sm font-bold" style={{ color: 'var(--color-text)' }}>VenueSync</span>
        </div>
        <div className="flex items-center gap-6 text-xs" style={{ color: 'var(--color-muted)' }}>
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
        </div>
        <div className="text-xs" style={{ color: 'var(--color-muted)' }}>© 2026 VenueSync. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default function HomePage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      <NavBar />
      <HeroSection />
      <ProblemSolution />
      <FeaturesSection />
      <CalendarPreview />
      <StatsSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  )
}