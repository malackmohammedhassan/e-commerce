'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Search, ShoppingBag } from 'lucide-react'
import { Container } from '@/components/ui'
import { cn } from '@/lib/cn'
import { useCartStore } from '@/store'
import { CartDrawer } from '@/components/commerce'

const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { getItemCount } = useCartStore()
  const itemCount = getItemCount()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled ? 'bg-white/95 backdrop-blur-sm py-4' : 'bg-transparent py-6'
        )}
      >
        <Container>
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="font-heading text-3xl md:text-4xl tracking-wider text-text hover:text-primary transition-colors">
              REVUP
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-12">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm tracking-widest uppercase font-medium hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-6">
              <Link
                href="/search"
                className="text-sm tracking-widest uppercase hover:text-primary transition-colors flex items-center gap-2"
              >
                <Search size={18} />
                <span>Search</span>
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="text-sm tracking-widest uppercase hover:text-primary transition-colors flex items-center gap-2"
              >
                <ShoppingBag size={18} />
                <span>Cart ({itemCount})</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 -mr-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>

          {/* Mobile Menu */}
          <div
            className={cn(
              'md:hidden overflow-hidden transition-all duration-500',
              isMobileMenuOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
            )}
          >
            <div className="flex flex-col gap-6 pb-6 border-t border-border pt-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm tracking-widest uppercase font-medium hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-4 pt-4 border-t border-border">
                <Link
                  href="/search"
                  className="text-left text-sm tracking-widest uppercase hover:text-primary transition-colors flex items-center gap-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Search size={18} />
                  Search
                </Link>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    setIsCartOpen(true)
                  }}
                  className="text-left text-sm tracking-widest uppercase hover:text-primary transition-colors flex items-center gap-2"
                >
                  <ShoppingBag size={18} />
                  Cart ({itemCount})
                </button>
              </div>
            </div>
          </div>
        </Container>
      </header>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}