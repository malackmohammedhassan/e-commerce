'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Container, Section, Heading2, BodyText } from '@/components/ui'
import { collections } from '@/data/products'
import { Heading3 } from '@/components/ui'

export default function CollectionsPage() {
  return (
    <>
      <Section className="pt-32">
        <Container>
          <Heading2 className="mb-4">Collections</Heading2>
          <BodyText className="mb-12 max-w-xl">Curated drops for every move. From street to formal, we've got the step covered.</BodyText>

          <div className="grid md:grid-cols-2 gap-8">
            {collections.map((collection) => (
              <Link
                key={collection.id}
                href={`/collections/${collection.slug}`}
                className="group relative aspect-[16/9] overflow-hidden"
              >
                <div className="absolute inset-0 bg-border">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Heading3 className="text-white mb-2">{collection.name}</Heading3>
                    <p className="text-white/80 text-sm">{collection.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}