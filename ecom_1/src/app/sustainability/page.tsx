import { Container, Section, Heading2, Heading3, BodyText, Label } from '@/components/ui'

export default function SustainabilityPage() {
  return (
    <>
      <Section className="pt-32">
        <Container>
          <div className="max-w-3xl">
            <Label className="text-primary mb-6 block">Our Commitment</Label>
            <Heading2 className="mb-8">Sustainability</Heading2>
            <BodyText className="text-lg mb-12">
              We believe luxury and responsibility can coexist. Our commitment to sustainability
              shapes every decision we make.
            </BodyText>
          </div>
        </Container>
      </Section>

      <Section className="bg-border">
        <Container>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <Heading3 className="text-2xl mb-4">Materials</Heading3>
              <BodyText>Sourcing premium, sustainable materials from certified suppliers who share our values.</BodyText>
            </div>
            <div>
              <Heading3 className="text-2xl mb-4">Production</Heading3>
              <BodyText>Working with factories that meet strict environmental and ethical standards.</BodyText>
            </div>
            <div>
              <Heading3 className="text-2xl mb-4">Packaging</Heading3>
              <BodyText>Using 100% recycled and recyclable materials for all shipments.</BodyText>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-3xl">
            <Heading3 className="mb-6">Our Goals</Heading3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 bg-primary text-white flex items-center justify-center flex-shrink-0">✓</span>
                <BodyText>Carbon neutral operations by 2028</BodyText>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 bg-primary text-white flex items-center justify-center flex-shrink-0">✓</span>
                <BodyText>100% sustainable materials by 2030</BodyText>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 bg-primary text-white flex items-center justify-center flex-shrink-0">✓</span>
                <BodyText>Zero waste to landfill</BodyText>
              </li>
            </ul>
          </div>
        </Container>
      </Section>
    </>
  )
}