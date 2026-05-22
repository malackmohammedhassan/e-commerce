'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Container, Section, Heading2, Button, BodyText, Heading4 } from '@/components/ui'
import { Heart } from 'lucide-react'

export default function WishlistPage() {
  const wishlistItems: any[] = []

  return (
    <Section className="pt-32">
      <Container>
        <Heading2 className="mb-12">Wishlist</Heading2>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={64} className="mx-auto text-border mb-6" />
            <Heading4 className="mb-4">Your wishlist is empty</Heading4>
            <BodyText className="mb-8">Save items you love by clicking the heart icon</BodyText>
            <Button variant="primary" href="/shop">
              Browse Products
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div key={item.id}>
                <div className="aspect-[3/4] bg-border mb-4">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <h4 className="font-medium">{item.name}</h4>
                <p className="text-text-secondary">${item.price}</p>
              </div>
            ))}
          </div>
        )}
      </Container>
    </Section>
  )
}