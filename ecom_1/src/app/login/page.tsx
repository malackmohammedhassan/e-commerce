'use client'

import Link from 'next/link'
import { Container, Section, Heading2, Button, BodyText, Heading4 } from '@/components/ui'

export default function LoginPage() {
  return (
    <Section className="pt-32 min-h-screen">
      <Container>
        <div className="max-w-md mx-auto">
          <Heading2 className="text-center mb-8">Welcome Back</Heading2>

          <form className="space-y-6">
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="w-4 h-4" />
                Remember me
              </label>
              <Link href="/forgot-password" className="text-sm hover:text-primary">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" variant="primary" size="large" className="w-full">
              Sign In
            </Button>
          </form>

          <div className="text-center mt-8">
            <BodyText className="mb-4">Don't have an account?</BodyText>
            <Link href="/register">
              <Button variant="outline">Create Account</Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  )
}