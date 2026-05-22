import Link from 'next/link'
import { Container, Label } from '@/components/ui'

const footerLinks = {
  shop: [
    { label: 'New Arrivals', href: '/new' },
    { label: 'Bestsellers', href: '/bestsellers' },
    { label: 'Collections', href: '/collections' },
    { label: 'Sale', href: '/sale' },
  ],
  help: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Shipping', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
    { label: 'Size Guide', href: '/size-guide' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Sustainability', href: '/sustainability' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-text text-white py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-heading text-4xl tracking-wider hover:text-primary transition-colors">
              REVUP
            </Link>
            <p className="mt-6 text-sm text-white/60 leading-relaxed max-w-xs">
              Premium footwear for those who walk with intent.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <Label className="text-white/40 mb-6 block">Shop</Label>
            <ul className="space-y-4">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <Label className="text-white/40 mb-6 block">Help</Label>
            <ul className="space-y-4">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <Label className="text-white/40 mb-6 block">Company</Label>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">2026 REVUP. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-xs text-white/40 hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-xs text-white/40 hover:text-primary transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}