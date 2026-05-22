'use client'

import { Container, Section, Heading2, BodyText, Heading4 } from '@/components/ui'

export default function PrivacyPolicyPage() {
  return (
    <Section className="pt-32">
      <Container>
        <div className="max-w-3xl">
          <Heading2 className="mb-8">Privacy Policy</Heading2>
          <BodyText className="text-text-secondary mb-8">Last updated: May 2026</BodyText>

          <div className="space-y-8">
            <div>
              <Heading4 className="mb-4">Information We Collect</Heading4>
              <BodyText>We collect information you provide directly when creating an account, placing an order, or contacting us. This includes name, email, shipping address, payment information, and purchase history.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">How We Use Your Information</Heading4>
              <BodyText>We use your information to process orders, provide customer service, send marketing communications (with your consent), and improve our services. We never sell your personal information to third parties.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Data Security</Heading4>
              <BodyText>We implement industry-standard security measures to protect your personal information, including encryption for payment transactions and secure storage of account data.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Your Rights</Heading4>
              <BodyText>You have the right to access, update, or delete your personal information at any time. Contact our support team to exercise these rights or opt out of marketing communications.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Cookies</Heading4>
              <BodyText>We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookies through your browser settings.</BodyText>
            </div>

            <div>
              <Heading4 className="mb-4">Contact Us</Heading4>
              <BodyText>For questions about this privacy policy, contact us at privacy@revup.com</BodyText>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}