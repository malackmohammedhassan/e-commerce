'use client'

import Link from 'next/link'
import { Container, Section, Heading2, Button, BodyText } from '@/components/ui'

export default function RegisterPage() {
  return (
    <Section className="pt-32 min-h-screen">
      <Container>
        <div className="max-w-md mx-auto">
          <Heading2 className="text-center mb-8">Create Account</Heading2>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">First Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Last Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Confirm Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                placeholder="••••••••"
              />
            </div>

            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="w-4 h-4 mt-1" />
              <span>I agree to the <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy-policy" className="underline">Privacy Policy</Link></span>
            </label>

            <Button type="submit" variant="primary" size="large" className="w-full">
              Create Account
            </Button>
          </form>

          <div className="text-center mt-8">
            <BodyText className="mb-4">Already have an account?</BodyText>
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  )
}