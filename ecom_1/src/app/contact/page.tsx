'use client'

import { Container, Section, Heading2, Button, BodyText, Heading4 } from '@/components/ui'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  return (
    <Section className="pt-32">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <Heading2 className="mb-6">Get in Touch</Heading2>
            <BodyText className="mb-8">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</BodyText>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail size={24} className="text-primary mt-1" />
                <div>
                  <h4 className="font-medium mb-1">Email</h4>
                  <p className="text-text-secondary">hello@revup.com</p>
                  <p className="text-text-secondary">support@revup.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={24} className="text-primary mt-1" />
                <div>
                  <h4 className="font-medium mb-1">Phone</h4>
                  <p className="text-text-secondary">+1 (555) 123-4567</p>
                  <p className="text-text-secondary text-xs">Mon-Fri, 9am-6pm EST</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin size={24} className="text-primary mt-1" />
                <div>
                  <h4 className="font-medium mb-1">Studio</h4>
                  <p className="text-text-secondary">123 Fashion Avenue</p>
                  <p className="text-text-secondary">New York, NY 10001</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text" />
                </div>
                <div>
                  <label className="block text-sm mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text" />
              </div>
              <div>
                <label className="block text-sm mb-2">Subject</label>
                <select className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text">
                  <option>General Inquiry</option>
                  <option>Order Support</option>
                  <option>Product Question</option>
                  <option>Partnership</option>
                  <option>Press</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Message</label>
                <textarea rows={5} className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text resize-none" />
              </div>
              <Button type="submit" variant="primary" size="large" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  )
}