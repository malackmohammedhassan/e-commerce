import { Container, Section, Heading2, BodyText, Heading4, Label } from '@/components/ui'

export default function PressPage() {
  return (
    <Section className="pt-32">
      <Container>
        <div className="max-w-3xl">
          <Heading2 className="mb-8">Press</Heading2>
          <BodyText className="mb-12">Latest news, press releases, and media coverage.</BodyText>

          <div className="space-y-8">
            <div className="border-b border-border pb-8">
              <Label className="text-primary mb-2 block">May 2026</Label>
              <Heading4 className="mb-2">REVUP Launches Limited Edition Collection</Heading4>
              <BodyText>Our newest collection features sustainable materials and bold new designs.</BodyText>
            </div>
            <div className="border-b border-border pb-8">
              <Label className="text-primary mb-2 block">April 2026</Label>
              <Heading4 className="mb-2">REVUP Expands to European Markets</Heading4>
              <BodyText>We're bringing premium footwear to fashion-forward customers across Europe.</BodyText>
            </div>
            <div>
              <Label className="text-primary mb-2 block">March 2026</Label>
              <Heading4 className="mb-2">Awarded Best Sustainable Brand 2026</Heading4>
              <BodyText>Recognition from Fashion Industry Awards for our commitment to sustainability.</BodyText>
            </div>
          </div>

          <div className="mt-12 p-8 bg-border">
            <Heading4 className="mb-4">Media Inquiries</Heading4>
            <BodyText>For press inquiries, interviews, and asset requests, contact:</BodyText>
            <p className="mt-2">press@revup.com</p>
          </div>
        </div>
      </Container>
    </Section>
  )
}