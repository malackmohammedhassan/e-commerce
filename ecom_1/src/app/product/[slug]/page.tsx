'use client'

import { notFound } from 'next/navigation'
import { Container, Section, Button, Heading3, BodyText, Label } from '@/components/ui'
import { ProductGallery, ProductInfo, ProductGrid } from '@/components/commerce'
import { getProductBySlug, products } from '@/data/products'
import { ChevronDown } from 'lucide-react'
import { useState, use } from 'react'
import { cn } from '@/lib/cn'
import Image from 'next/image'

interface AccordionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-6 text-left"
      >
        <span className="font-medium">{title}</span>
        <ChevronDown
          size={20}
          className={cn('transition-transform duration-300', isOpen && 'rotate-180')}
        />
      </button>
      <div
        className={cn(
          'overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-96 pb-6' : 'max-h-0'
        )}
      >
        {children}
      </div>
    </div>
  )
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const sizes = ['7', '8', '9', '10', '11', '12']

  return (
    <>
      <Section className="pt-32">
        <Container>
          {/* Breadcrumbs */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm">
              <li><a href="/" className="text-text-secondary hover:text-text">Home</a></li>
              <li><span className="text-text-secondary">/</span></li>
              <li><a href="/shop" className="text-text-secondary hover:text-text">Shop</a></li>
              <li><span className="text-text-secondary">/</span></li>
              <li><a href={`/shop/${product.category.toLowerCase().replace(' ', '-')}`} className="text-text-secondary hover:text-text">{product.category}</a></li>
              <li><span className="text-text-secondary">/</span></li>
              <li className="text-text">{product.name}</li>
            </ol>
          </nav>

          {/* Product Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Gallery */}
            <ProductGallery images={product.images} productName={product.name} />

            {/* Info */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <ProductInfo
                productId={product.id}
                name={product.name}
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                description={product.description}
                sizes={sizes}
                inventory={product.inventory}
                image={product.images[0]}
                sku={`REV-${product.id.toUpperCase()}`}
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Product Details Accordions */}
      <Section className="border-t border-border">
        <Container>
          <div className="max-w-3xl">
            <Accordion title="Description" defaultOpen>
              <BodyText>{product.description}</BodyText>
            </Accordion>
            <Accordion title="Shipping & Returns">
              <div className="space-y-4 text-sm text-text-secondary">
                <p>Free shipping on orders over $200. Express at checkout.</p>
                <p>30-day returns. Unworn. Original packaging. On us.</p>
                <p>Ships in 1-2 business days.</p>
              </div>
            </Accordion>
            <Accordion title="Care Instructions">
              <div className="space-y-2 text-sm text-text-secondary">
                <p>• Store in a cool, dry place away from direct sunlight</p>
                <p>• Use a shoe tree to maintain shape</p>
                <p>• Clean with appropriate leather cleaner</p>
                <p>• Polish regularly to maintain appearance</p>
              </div>
            </Accordion>
            <Accordion title="Warranty">
              <BodyText>2-year warranty on all products. Manufacturing defects. No exceptions.</BodyText>
            </Accordion>
          </div>
        </Container>
      </Section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <Section className="border-t border-border">
          <Container>
            <Heading3 className="mb-10">You May Also Like</Heading3>
            <ProductGrid products={relatedProducts} columns={4} />
          </Container>
        </Section>
      )}

      {/* Editorial Section */}
      <Section className="bg-text text-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/5] bg-white/10 relative overflow-hidden">
              <Image
                src="/hero-banner.png"
                alt="Campaign"
                fill
                className="object-cover opacity-60"
              />
            </div>
            <div>
              <Label className="text-primary mb-6 block">The Campaign</Label>
              <Heading3 className="text-white mb-6">Crafted for the Bold</Heading3>
              <BodyText className="text-white/70 mb-8">
                Every piece in our collection is designed for those who refuse to blend in.
                Premium materials, expert craftsmanship, and timeless design come together
                in footwear that makes a statement.
              </BodyText>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-text">
                Explore Our Story
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}