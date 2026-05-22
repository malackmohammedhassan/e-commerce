import { Container, Section, Heading2, BodyText, Heading4, Button } from '@/components/ui'

export default function CareersPage() {
  return (
    <Section className="pt-32">
      <Container>
        <div className="max-w-3xl">
          <Heading2 className="mb-8">Careers</Heading2>
          <BodyText className="mb-12">Join the REVUP team and help shape the future of modern luxury footwear.</BodyText>

          <div className="space-y-6">
            <div className="border border-border p-6">
              <Heading4 className="mb-2">Senior Product Designer</Heading4>
              <BodyText className="mb-4">Design innovative footwear collections for a global audience.</BodyText>
              <Button variant="outline" size="small">Apply Now</Button>
            </div>
            <div className="border border-border p-6">
              <Heading4 className="mb-2">Marketing Manager</Heading4>
              <BodyText className="mb-4">Lead brand campaigns and drive customer engagement.</BodyText>
              <Button variant="outline" size="small">Apply Now</Button>
            </div>
            <div className="border border-border p-6">
              <Heading4 className="mb-2">Customer Experience Specialist</Heading4>
              <BodyText className="mb-4">Provide exceptional support to our worldwide community.</BodyText>
              <Button variant="outline" size="small">Apply Now</Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}