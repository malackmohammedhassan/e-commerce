'use client'

import { Container, Section, Heading2, BodyText, Heading4 } from '@/components/ui'

export default function TermsPage() {
  return (
    <Section className="pt-32">
      <Container>
        <div className="max-w-3xl">
          <Heading2 className="mb-8">Terms of Service</Heading2>
          <BodyText className="text-text-secondary mb-8">Last updated: May 2026</BodyText>

          <div className="space-y-8">
            <div>
              <Heading4 className="mb-4">Acceptance of Terms</Heading4>
              <BodyText>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Use License</Heading4>
              <BodyText>Permission is granted to temporarily use REVUP for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Product Information</Heading4>
              <BodyText>We make every effort to display accurate product information including colors, sizes, and pricing. However, we cannot guarantee that your monitor's display will be accurate.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Orders & Payment</Heading4>
              <BodyText>All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order for any reason. Payment must be received prior to order fulfillment.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Intellectual Property</Heading4>
              <BodyText>All content on this website including logos, images, text, and designs are the property of REVUP and may not be reproduced without written permission.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Limitation of Liability</Heading4>
              <BodyText>REVUP will not be liable for any damages arising out of the use or inability to use the materials on this website.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Contact</Heading4>
              <BodyText>For questions about these terms, contact us at legal@revup.com</BodyText>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}