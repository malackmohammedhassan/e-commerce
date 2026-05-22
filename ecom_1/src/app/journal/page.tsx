'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Container, Section, Heading2, BodyText, Label } from '@/components/ui'
import { Heading3 } from '@/components/ui'

const articles = [
  {
    id: '1',
    title: 'The Art of Italian Leather',
    slug: 'art-of-italian-leather',
    excerpt: 'Discover what makes Italian leather the gold standard in luxury footwear...',
    image: '/journal/leather.png',
    date: 'May 10, 2026',
    category: 'Craftsmanship',
  },
  {
    id: '2',
    title: 'Sneaker Culture in 2026',
    slug: 'sneaker-culture-2026',
    excerpt: 'How the sneaker landscape has evolved and what it means for the modern gentleman...',
    image: '/journal/sneakers.png',
    date: 'May 5, 2026',
    category: 'Culture',
  },
  {
    id: '3',
    title: 'Building a Capsule Wardrobe',
    slug: 'capsule-wardrobe',
    excerpt: 'Essential footwear pieces every man needs for a versatile, stylish wardrobe...',
    image: '/journal/wardrobe.png',
    date: 'April 28, 2026',
    category: 'Style Guide',
  },
]

export default function JournalPage() {
  return (
    <Section className="pt-32">
      <Container>
        <Heading2 className="mb-4">The Journal</Heading2>
        <BodyText className="mb-12 max-w-xl">Stories about style, craftsmanship, and the culture that shapes modern luxury.</BodyText>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link key={article.id} href={`/journal/${article.slug}`} className="group">
              <div className="aspect-[4/3] bg-border mb-6 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-4 mb-3">
                <Label className="text-primary">{article.category}</Label>
                <span className="text-xs text-text-secondary">{article.date}</span>
              </div>
              <Heading3 className="text-xl mb-3 group-hover:text-primary transition-colors">
                {article.title}
              </Heading3>
              <BodyText className="text-sm">{article.excerpt}</BodyText>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  )
}