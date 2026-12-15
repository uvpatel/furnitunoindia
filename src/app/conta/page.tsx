
'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import {
  IconBrandInstagram,
  IconBrandFacebook,
  IconBrandYoutube,
  IconMail,
  IconPhone,
  IconMapPin,
  IconArrowRight,
  IconPaperclip,
  IconCheck,
} from '@tabler/icons-react'

// Swap for your own image path (the living-room photo)
const IMAGE_URL = '/images/contact-hero.jpg'

const SERVICES = [
  'Bespoke Furniture',
  'Design Studio',
  'Imported Furniture',
  'Turnkey Solutions',
  'Home',
  'Hotel',
  'Corporate Space',
  'Other',
]

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Collections', href: '/collections' },
  { label: 'Our Projects', href: '/our-projects' },
  { label: 'Blog Page', href: '/blog-page' },
  { label: 'Contacts', href: '/contacts' },
]

// Palette
const TERRACOTTA = '#a65f45'
const TERRACOTTA_DARK = '#8f4f38'
const BROWN = '#2b2623'
const CREAM = '#f4f2ef'
const INK = '#151311'
const MUTED = '#6f6962'

function SocialBtn({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="w-8 h-8 rounded-xl flex items-center justify-center hover:opacity-80 hover:-translate-y-0.5 transition-all"
      style={{ background: CREAM, color: BROWN }}
    >
      {children}
    </button>
  )
}

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [budget, setBudget] = useState('')
  const [timeframe, setTimeframe] = useState('')
  const [message, setMessage] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const toggle = (s: string) =>
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise((r) => setTimeout(r, 1000))
    setSending(false)
    setSent(true)
  }

  const inputCls =
    'flex-1 min-w-0 text-sm px-3 py-2.5 rounded-xl border border-black/10 bg-transparent placeholder-[#6f6962]/60 focus:outline-none focus:ring-2 focus:ring-[#a65f45] focus:border-transparent transition'

  const delay = (ms: number) => ({ animationDelay: `${ms}ms` })

  return (
    <div className="min-h-screen bg-white p-3 sm:p-4 md:p-6">
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes fadeDown { from { opacity: 0; transform: translateY(-14px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes slowZoom { from { transform: scale(1.08) } to { transform: scale(1) } }
        @keyframes pop { 0% { transform: scale(.6); opacity: 0 } 70% { transform: scale(1.08) } 100% { transform: scale(1); opacity: 1 } }
        .a-up { opacity: 0; animation: fadeUp .8s cubic-bezier(.2,.7,.2,1) forwards }
        .a-down { opacity: 0; animation: fadeDown .7s cubic-bezier(.2,.7,.2,1) forwards }
        .a-zoom { animation: slowZoom 2.4s cubic-bezier(.2,.7,.2,1) forwards }
        .a-pop { animation: pop .5s ease-out forwards }
        @media (prefers-reduced-motion: reduce) {
          .a-up, .a-down, .a-zoom, .a-pop { animation: none; opacity: 1; transform: none }
        }
      `}</style>

      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[calc(100vh-24px)] sm:min-h-[calc(100vh-32px)] md:min-h-[calc(100vh-48px)]">
        {/* Background image */}
        <img
          src={IMAGE_URL}
          alt="Furnituno studio interior"
          className="a-zoom absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay for readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(43,38,35,.85) 0%, rgba(43,38,35,.35) 45%, rgba(43,38,35,.25) 100%)',
          }}
        />

        <div className="relative z-10 flex flex-col min-h-[calc(100vh-24px)] sm:min-h-[calc(100vh-32px)] md:min-h-[calc(100vh-48px)] p-4 sm:p-6 md:p-8 gap-6">
          {/* Navbar */}
          <nav className="a-down bg-white/60 backdrop-blur-md rounded-2xl shadow-sm pl-3 sm:pl-4 pr-2 py-2 w-full sm:w-auto sm:self-start flex items-center gap-3 sm:gap-6">
            <Link
              href="/"
              className="font-display text-sm font-bold tracking-[0.12em] whitespace-nowrap"
              style={{ color: TERRACOTTA }}
            >
              FURNITUNO
            </Link>

            <div className="hidden md:flex items-center gap-5">
              {NAV.map((n) => (
                <Link
                  key={n.label}
                  href={n.href}
                  className="text-sm font-medium whitespace-nowrap hover:opacity-60 transition-opacity"
                  style={{
                    color: n.label === 'Contacts' ? TERRACOTTA : INK,
                    borderBottom: n.label === 'Contacts' ? `2px solid ${TERRACOTTA}` : 'none',
                  }}
                >
                  {n.label}
                </Link>
              ))}
            </div>

            <a
              href="#inquiry"
              className="ml-auto text-white text-sm font-medium px-4 sm:px-5 py-2 rounded-xl transition-colors"
              style={{ background: TERRACOTTA }}
              onMouseEnter={(e) => (e.currentTarget.style.background = TERRACOTTA_DARK)}
              onMouseLeave={(e) => (e.currentTarget.style.background = TERRACOTTA)}
            >
              Start a project
            </a>
          </nav>

          <div className="flex-1 min-h-[2rem]" />

          {/* Headline + form */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="lg:max-w-lg xl:max-w-2xl shrink-0">
              <p
                className="a-up text-xs uppercase tracking-[0.2em] text-white/80 mb-3"
                style={delay(200)}
              >
                Contacts
              </p>
              <h1
                className="a-up text-white text-3xl sm:text-4xl xl:text-5xl font-medium leading-tight drop-shadow-lg"
                style={delay(350)}
              >
                Get in touch for
                <br />
                bespoke{' '}
                <span
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontStyle: 'italic',
                    fontWeight: 400,
                  }}
                >
                  furniture
                </span>
              </h1>
              <p
                className="a-up mt-4 max-w-md text-sm sm:text-base text-white/85"
                style={delay(500)}
              >
                Whether it's bespoke, imported, or turnkey solutions for your home, hotel, or
                corporate space, we're here to help.
              </p>

              {/* Contact details */}
              <div
                className="a-up mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 text-sm text-white/90"
                style={delay(650)}
              >
                <a
                  href="mailto:info@furnitunoindia.com"
                  className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
                >
                  <IconMail size={16} stroke={1.75} /> info@furnitunoindia.com
                </a>
                <a
                  href="tel:+919409040767"
                  className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
                >
                  <IconPhone size={16} stroke={1.75} /> +91 94090 40767
                </a>
                <span className="inline-flex items-center gap-2">
                  <IconMapPin size={16} stroke={1.75} /> Anand, Gujarat, India - 388001
                </span>
              </div>
            </div>

            {/* Form card */}
            <div
              id="inquiry"
              className="a-up w-full lg:w-[min(520px,45%)] shrink-0"
              style={delay(450)}
            >
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden p-4 sm:p-6 flex flex-col gap-4">
                <h2
                  className="text-xl sm:text-2xl font-semibold tracking-tight"
                  style={{ color: INK }}
                >
                  Make an inquiry 👋
                </h2>

                {/* Email + socials */}
                <div
                  className="flex flex-row items-center justify-between gap-3 rounded-2xl px-4 py-2.5"
                  style={{ background: CREAM }}
                >
                  <div className="min-w-0">
                    <p className="text-xs" style={{ color: MUTED }}>
                      Drop us a line
                    </p>
                    <a
                      href="mailto:info@furnitunoindia.com"
                      className="font-semibold hover:underline truncate block"
                      style={{ color: TERRACOTTA }}
                    >
                      info@furnitunoindia.com
                    </a>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <SocialBtn label="Instagram">
                      <IconBrandInstagram size={16} stroke={1.75} />
                    </SocialBtn>
                    <SocialBtn label="Facebook">
                      <IconBrandFacebook size={16} stroke={1.75} />
                    </SocialBtn>
                    <SocialBtn label="YouTube">
                      <IconBrandYoutube size={16} stroke={1.75} />
                    </SocialBtn>
                  </div>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-black/10" />
                  <span className="text-sm font-medium" style={{ color: MUTED }}>
                    OR
                  </span>
                  <div className="flex-1 h-px bg-black/10" />
                </div>

                {sent ? (
                  <div className="flex flex-col items-center text-center py-6 gap-3">
                    <div
                      className="a-pop w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ background: '#e8f1e4', color: '#3f7a3a' }}
                    >
                      <IconCheck size={22} stroke={2.25} />
                    </div>
                    <h3 className="text-base font-semibold" style={{ color: INK }}>
                      You're all set!
                    </h3>
                    <p className="text-sm" style={{ color: MUTED }}>
                      Expect a reply within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <label className="text-sm font-medium" style={{ color: INK }}>
                      Tell us about your space
                    </label>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        required
                        className={inputCls}
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                      <input
                        required
                        type="email"
                        className={inputCls}
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        className={inputCls}
                        placeholder="Approximate project budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                      />
                      <input
                        className={inputCls}
                        placeholder="Timeframe, e.g. 2-3 months"
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                      />
                    </div>

                    <textarea
                      rows={4}
                      className={`${inputCls} resize-none`}
                      placeholder="Tell us what you'd like to build or furnish..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium" style={{ color: INK }}>
                        I need help with...
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {SERVICES.map((s) => {
                          const active = selected.includes(s)
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() => toggle(s)}
                              className="text-xs font-medium px-3 py-2 rounded-lg border transition-all"
                              style={
                                active
                                  ? { background: CREAM, color: INK, borderColor: TERRACOTTA }
                                  : { background: '#fff', color: MUTED, borderColor: 'rgba(0,0,0,.1)' }
                              }
                            >
                              {s}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Upload */}
                    <div className="flex items-center gap-3">
                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/*,.pdf"
                        className="hidden"
                        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                      />
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="inline-flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-full border transition-colors hover:bg-[#f4f2ef]"
                        style={{ color: TERRACOTTA, borderColor: TERRACOTTA }}
                      >
                        <IconPaperclip size={15} stroke={1.75} /> Choose file
                      </button>
                      <span className="text-xs truncate" style={{ color: MUTED }}>
                        {file ? file.name : 'Plans or photos (optional)'}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full text-white text-sm font-semibold py-3 rounded-2xl transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                      style={{ background: TERRACOTTA }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = TERRACOTTA_DARK)}
                      onMouseLeave={(e) => (e.currentTarget.style.background = TERRACOTTA)}
                    >
                      {sending ? 'Sending...' : 'Send inquiry'}
                      {!sending && <IconArrowRight size={18} stroke={2} />}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}