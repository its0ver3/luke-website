import { Instagram } from 'lucide-react'
import { INSTAGRAM_URL, FOOTER } from '../data/content'

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-secondary rounded-t-3xl mt-[-1px]">
      <div className="max-w-container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo + Tagline */}
          <div className="md:col-span-1">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="font-heading text-2xl tracking-widest text-text-primary">
              LUKE HARNELL
            </a>
            <p className="mt-4 text-text-secondary text-sm leading-relaxed">
              {FOOTER.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg tracking-wider text-text-primary mb-4">QUICK LINKS</h4>
            <ul className="space-y-2">
              {FOOTER.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-text-secondary hover:text-text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg tracking-wider text-text-primary mb-4">SERVICES</h4>
            <ul className="space-y-2">
              {FOOTER.services.map((s) => (
                <li key={s} className="text-text-secondary text-sm">{s}</li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-heading text-lg tracking-wider text-text-primary mb-4">CONNECT</h4>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors text-sm"
            >
              <Instagram className="w-5 h-5" />
              @lukeharnelllift
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <hr className="border-white/10 mt-12 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs font-mono">
            &copy; {new Date().getFullYear()} Luke Harnell Lift. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-text-muted text-xs font-mono">System Operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
