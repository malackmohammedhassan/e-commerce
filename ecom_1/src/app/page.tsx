import { Container, Section, Heading1, Heading2, Heading3, BodyText, Label, Button } from '@/components/ui'
import { AnimatedSection } from '@/components/motion'
import Link from 'next/link'
import Image from 'next/image'
import { getFeaturedProducts, categories } from '@/data/products'
import { ProductGrid } from '@/components/commerce'

export default function Home() {
  const featuredProducts = getFeaturedProducts().slice(0, 4)

  return (
    <>
      {/* Hero Section */}
      <Section className="min-h-screen flex items-center pt-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <Label className="text-primary mb-6 block">Spring / Summer 2026</Label>
              <Heading1 className="mb-6">
                STEP UP.<br />
                STAND OUT.
              </Heading1>
              <BodyText className="max-w-md mb-10">
                Premium leather engineered for everyday movement.
                Structured comfort with a sharper edge.
              </BodyText>
              <div className="flex flex-wrap gap-4">
                <Link href="/shop">
                  <Button variant="primary" size="large">
                    Shop Now
                  </Button>
                </Link>
                <Link href="/collections/new-arrivals">
                  <Button variant="outline" size="large">
                    View Lookbook
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
            <AnimatedSection className="relative">
              <div className="aspect-[4/5] bg-border rounded-sm overflow-hidden">
                <Image
                  src="/hero-banner.png"
                  alt="REVUP Premium Footwear"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      {/* Categories Section */}
      <Section spacing="large" className="border-t border-border">
        <Container>
          <AnimatedSection className="text-center mb-16">
            <Heading2>Categories</Heading2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {categories.slice(0, 3).map((category) => (
              <AnimatedSection key={category.id}>
                <Link href={`/shop/${category.slug}`} className="group block">
                  <div className="aspect-[3/4] bg-border rounded-sm overflow-hidden mb-6 relative">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-2xl md:text-3xl tracking-tight uppercase">{category.name}</h3>
                    <span className="text-text-secondary text-sm">View</span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured Products Section */}
      <Section className="border-t border-border">
        <Container>
          <AnimatedSection className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <Label className="text-primary mb-4 block">Best Sellers</Label>
              <Heading2>MOST WANTED</Heading2>
            </div>
            <Link href="/shop">
              <Button variant="outline">View All</Button>
            </Link>
          </AnimatedSection>
          <ProductGrid products={featuredProducts} columns={4} />
        </Container>
      </Section>

      {/* Editorial Section */}
      <Section spacing="large" className="border-t border-border bg-text text-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <div className="aspect-[4/3] bg-white/10 rounded-sm overflow-hidden relative">
                <Image
                  src="/editorial/campaign.png"
                  alt="REVUP Editorial"
                  fill
                  className="object-cover opacity-80"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <Label className="text-primary mb-6 block">Philosophy</Label>
              <Heading2 className="text-white mb-8">
                BUILT<br />FOR<br />MOTION
              </Heading2>
              <BodyText className="text-white/70 mb-10 max-w-md">
                Footwear that carries presence. Designed for long days,
                late nights, and constant motion through the city.
              </BodyText>
              <Link href="/about">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-text">
                  Our Story
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      {/* Newsletter Section */}
      <Section spacing="small" className="border-t border-border">
        <Container>
          <AnimatedSection className="max-w-2xl mx-auto text-center">
            <Label className="text-primary mb-4 block">Newsletter</Label>
            <Heading3 className="mb-6">GET ON THE LIST</Heading3>
            <BodyText className="mb-10">
              First access to new drops. No spam, just the essentials.
            </BodyText>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-6 py-4 bg-transparent border border-border text-sm tracking-wide placeholder:text-text-secondary focus:outline-none focus:border-text transition-colors"
              />
              <Button type="submit" variant="primary">
                Join
              </Button>
            </form>
          </AnimatedSection>
        </Container>
      </Section>
    </>
  )
}