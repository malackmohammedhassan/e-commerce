'use client'

import { notFound } from 'next/navigation'
import { use } from 'react'
import { Container, Section, Heading2, BodyText } from '@/components/ui'
import { ProductGrid } from '@/components/commerce'
import { collections, products } from '@/data/products'
import Image from 'next/image'
import Link from 'next/link'

export default function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const collection = collections.find((c) => c.slug === slug)

  if (!collection) {
    notFound()
  }

  const collectionProducts = products.filter((p) => p.featured).slice(0, 4)

  return (
    <>
      <div className="relative min-h-[50vh] flex items-center pt-32">
        <div className="absolute inset-0">
          <Image
            src={collection.image}
            alt={collection.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <Container>
          <div className="relative z-10 text-white">
            <nav className="mb-6">
              <ol className="flex items-center gap-2 text-sm">
                <li><Link href="/" className="text-white/70 hover:text-white">Home</Link></li>
                <li><span className="text-white/70">/</span></li>
                <li><Link href="/collections" className="text-white/70 hover:text-white">Collections</Link></li>
                <li><span className="text-white/70">/</span></li>
                <li>{collection.name}</li>
              </ol>
            </nav>
            <Heading2 className="text-white mb-4">{collection.name}</Heading2>
            <BodyText className="text-white/80 max-w-xl">{collection.description}</BodyText>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <Heading2 className="mb-12">Shop Collection</Heading2>
          {collectionProducts.length > 0 ? (
            <ProductGrid products={collectionProducts} columns={4} />
          ) : (
            <div className="text-center py-16">
              <BodyText>No products in this collection</BodyText>
            </div>
          )}
        </Container>
      </Section>
    </>
  )
}