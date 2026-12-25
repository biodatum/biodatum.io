import { useState } from 'react'
import { Activity, ChevronDown, Menu, ToyBrick, Workflow, X } from 'lucide-react'
import { builder, sangerweb, site } from '../content'
import { bookingLink, bookingProps } from './mail'

// Absolute links, so the header also works on sub-pages such as /bricks/.
const home = import.meta.env.BASE_URL
const links = [
  { name: 'About', href: `${home}#about` },
  { name: 'Services', href: `${home}#services` },
  { name: 'Work', href: `${home}#work` },
  { name: 'How it works', href: `${home}#process` },
  { name: 'Pricing', href: `${home}#pricing` },
  { name: 'FAQ', href: `${home}#faq` },
]
const tools = [
  { name: 'Bricks', href: `${home}bricks/`, Icon: ToyBrick },
  { name: 'Builder', href: builder.url, Icon: Workflow },
  { name: 'SangerWeb', href: sangerweb.url, Icon: Activity },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href={home} className="font-display text-xl font-semibold tracking-tight">
          Biodatum<span className="text-glow">.io</span>
          <span className="sr-only"> {site.name} home</span>
        </a>

        <nav className="hidden items-center gap-6 whitespace-nowrap text-sm lg:flex xl:gap-8" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="flex items-center gap-1.5 text-white/75 transition hover:text-white">
              {l.name}
            </a>
          ))}
          <div
            className="relative"
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setToolsOpen(false)}
            onKeyDown={(e) => e.key === 'Escape' && setToolsOpen(false)}
          >
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.focus() // Safari does not focus buttons on click, which onBlur relies on
                setToolsOpen(!toolsOpen)
              }}
              aria-expanded={toolsOpen}
              className="flex items-center gap-1 text-white/75 transition hover:text-white"
            >
              Tools
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            {toolsOpen && (
              <ul className="absolute right-0 top-full mt-3 min-w-44 rounded-md border border-white/10 bg-ink py-2 shadow-lg">
                {tools.map((t) => (
                  <li key={t.href}>
                    <a href={t.href} onClick={() => setToolsOpen(false)} className="flex items-center gap-2 px-4 py-2 text-white/75 hover:bg-white/10 hover:text-white">
                      <t.Icon size={17} className="text-glow" aria-hidden="true" />
                      {t.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <a href={bookingLink} {...bookingProps} className="rounded-md bg-glow px-4 py-2 font-semibold text-ink transition hover:bg-white">
            Book a call
          </a>
        </nav>

        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-6 py-3 lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-white/90">
              {l.name}
            </a>
          ))}
          <p className="pt-3 text-xs font-semibold uppercase tracking-wider text-white/50">Tools</p>
          {tools.map((t) => (
            <a key={t.href} href={t.href} onClick={() => setOpen(false)} className="flex items-center gap-2 py-3 pl-3 text-white/90">
              <t.Icon size={17} className="text-glow" aria-hidden="true" />
              {t.name}
            </a>
          ))}
          <a href={bookingLink} onClick={() => setOpen(false)} className="block py-3 text-white/90">
            Book a call
          </a>
        </nav>
      )}
    </header>
  )
}
