'use client'

import Image from 'next/image'
import { Container, Section, Heading2, Heading3, Heading4, BodyText, Button, Label } from '@/components/ui'

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative min-h-[60vh] flex items-center pt-32">
        <div className="absolute inset-0 bg-text">
          <Image
            src="/about/hero.png"
            alt="About REVUP"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
        <Container>
          <div className="relative z-10 text-white max-w-3xl">
            <Label className="text-primary mb-6 block">About</Label>
            <Heading2 className="text-white mb-6">BUILT FOR THE ICON</Heading2>
            <BodyText className="text-white/80 text-lg">
              Founded in 2020. Made for those who move through the world with intent.
            </BodyText>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Heading3 className="mb-6">THE CRAFT</Heading3>
              <BodyText className="mb-4">
                Every piece is designed in our studio and built by artisans who understand
                what it means to make something that lasts. Italian leather. Premium compounds.
                Time-honored techniques.
              </BodyText>
              <BodyText>
                We don't chase trends. We build footwear that carries you from morning meetings
                to late nights, with no apology needed.
              </BodyText>
            </div>
            <div className="aspect-[4/5] bg-border relative overflow-hidden">
              <Image src="/categories/formal-shoes.png" alt="Craftsmanship" fill className="object-cover" />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-border">
        <Container>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <span className="font-heading text-5xl text-primary mb-4 block">2020</span>
              <Heading4 className="mb-2">Started</Heading4>
              <BodyText>Built from a vision, not a pitch deck.</BodyText>
            </div>
            <div>
              <span className="font-heading text-5xl text-primary mb-4 block">50K+</span>
              <Heading4 className="mb-2">Community</Heading4>
              <BodyText>People who choose to stand out.</BodyText>
            </div>
            <div>
              <span className="font-heading text-5xl text-primary mb-4 block">2 YR</span>
              <Heading4 className="mb-2">Warranty</Heading4>
              <BodyText>On every pair we make. No exceptions.</BodyText>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/5] bg-border relative order-2 lg:order-1 overflow-hidden">
              <Image src="/categories/boots.png" alt="Sustainability" fill className="object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <Label className="text-primary mb-6 block">Responsibility</Label>
              <Heading3 className="mb-6">DOUBLE DOWN</Heading3>
              <BodyText className="mb-4">
                Real luxury means owning your impact. We source responsibly, build to last,
                and never hide behind buzzwords.
              </BodyText>
              <BodyText className="mb-8">
                Sustainable isn't a collection. It's how we operate. Every day. No exceptions.
              </BodyText>
              <Button variant="outline">Learn More</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}