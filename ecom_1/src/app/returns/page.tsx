'use client'

import { Container, Section, Heading2, BodyText, Heading4, Button } from '@/components/ui'

export default function ReturnsPage() {
  return (
    <Section className="pt-32">
      <Container>
        <div className="max-w-3xl">
          <Heading2 className="mb-8">Returns & Exchanges</Heading2>

          <div className="space-y-8">
            <div>
              <Heading4 className="mb-4">30-Day Return Policy</Heading4>
              <BodyText>We want you to love your purchase. If you're not completely satisfied, you may return most items within 30 days of delivery for a full refund or exchange.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Eligibility</Heading4>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary">
                <li>Items must be unworn with original tags attached</li>
                <li>Items must be in original packaging</li>
                <li>Footwear must be tried on carpeted surfaces</li>
                <li>Personalized or custom items are final sale</li>
                <li>Sale items may be returned for store credit only</li>
              </ul>
            </div>

            <div>
              <Heading4 className="mb-4">How to Return</Heading4>
              <ol className="list-decimal pl-6 space-y-2 text-text-secondary">
                <li>Log into your account and navigate to Orders</li>
                <li>Select the order containing the item(s) you wish to return</li>
                <li>Select the items and choose return reason</li>
                <li>Print the prepaid shipping label</li>
                <li>Pack items securely and attach label</li>
                <li>Drop off at any authorized shipping location</li>
              </ol>
            </div>

            <div>
              <Heading4 className="mb-4">Refunds</Heading4>
              <BodyText>Refunds are processed within 5-7 business days of receiving your return. Original shipping charges are non-refundable unless the return is due to our error.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Exchanges</Heading4>
              <BodyText>For size or color exchanges, please place a new order for the desired item and return the original following the steps above. This ensures you get your preferred item quickly.</BodyText>
            </div>

            <div className="pt-8 border-t border-border">
              <Button variant="primary">Start Return</Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}