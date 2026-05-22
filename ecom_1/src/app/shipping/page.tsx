'use client'

import { Container, Section, Heading2, BodyText, Heading4 } from '@/components/ui'

export default function ShippingPage() {
  return (
    <Section className="pt-32">
      <Container>
        <div className="max-w-3xl">
          <Heading2 className="mb-8">Shipping Information</Heading2>

          <div className="space-y-8">
            <div>
              <Heading4 className="mb-4">Shipping Options</Heading4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 border border-border">
                  <div>
                    <p className="font-medium">Standard Shipping</p>
                    <p className="text-sm text-text-secondary">5-7 business days</p>
                  </div>
                  <span className="text-text-secondary">$15</span>
                </div>
                <div className="flex justify-between items-center p-4 border border-border">
                  <div>
                    <p className="font-medium">Express Shipping</p>
                    <p className="text-sm text-text-secondary">2-3 business days</p>
                  </div>
                  <span className="text-text-secondary">$25</span>
                </div>
                <div className="flex justify-between items-center p-4 border border-border">
                  <div>
                    <p className="font-medium">Free Shipping</p>
                    <p className="text-sm text-text-secondary">5-7 business days on orders over $200</p>
                  </div>
                  <span className="text-green-600">Free</span>
                </div>
              </div>
            </div>

            <div>
              <Heading4 className="mb-4">International Shipping</Heading4>
              <BodyText>We ship to over 50 countries worldwide. International shipping rates and delivery times vary by destination. Duties and taxes are calculated at checkout.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Order Processing</Heading4>
              <BodyText>Orders placed before 2pm EST Monday-Friday are processed same day. Orders placed on weekends or holidays will be processed next business day.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Tracking</Heading4>
              <BodyText>Once your order ships, you'll receive an email with tracking information. You can also track your order in your account.</BodyText>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}