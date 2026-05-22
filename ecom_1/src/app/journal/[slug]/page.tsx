'use client'

import { notFound } from 'next/navigation'
import { use } from 'react'
import Image from 'next/image'
import { Container, Section, BodyText, Label, Heading2 } from '@/components/ui'
import Link from 'next/link'

const articles: Record<string, { title: string; content: string; image: string; date: string; category: string }> = {
  'art-of-italian-leather': {
    title: 'The Art of Italian Leather',
    image: '/journal/leather.png',
    date: 'May 10, 2026',
    category: 'Craftsmanship',
    content: `
      Italian leather has long been considered the gold standard in luxury goods. But what exactly makes it so special?

      The answer lies in centuries of tradition, unmatched expertise, and an unwavering commitment to quality. Italian tanneries, particularly those in Tuscany, have perfected their craft over generations, passing down knowledge from father to son.

      The process begins with the finest hides, sourced from cattle raised in controlled environments. These hides are then treated using traditional methods—some dating back to the Renaissance—that involve natural tannins extracted from tree bark, fruits, and roots.

      What sets Italian leather apart is not just the quality of the hide, but the patience of the process. While faster methods exist, Italian craftsmen understand that true quality cannot be rushed. Each hide is carefully inspected, tanned, and finished by hand.

      The result is leather that not only looks beautiful but ages gracefully, developing a unique patina that tells the story of its journey. This is why a pair of Italian leather shoes becomes more comfortable and more beautiful with each wearing.

      At REVUP, we source our leather from the finest Italian tanneries, working with artisans who share our passion for excellence. Every shoe we create is a testament to this heritage.
    `,
  },
}

export default function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const article = articles[slug]

  if (!article) {
    notFound()
  }

  return (
    <>
      <div className="relative h-[50vh] pt-32">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <Container>
          <div className="relative z-10 text-white">
            <div className="flex items-center gap-4 mb-4">
              <Label className="text-primary">{article.category}</Label>
              <span className="text-sm">{article.date}</span>
            </div>
            <Heading2 className="text-white max-w-2xl">{article.title}</Heading2>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <Link href="/journal" className="text-sm text-text-secondary hover:text-text mb-8 inline-block">
              ← Back to Journal
            </Link>
            <div className="prose prose-lg">
              {article.content.split('\n\n').map((paragraph, i) => (
                <BodyText key={i} className="mb-6">{paragraph}</BodyText>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}