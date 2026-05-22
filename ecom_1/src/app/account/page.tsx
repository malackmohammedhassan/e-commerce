'use client'

import Link from 'next/link'
import { Container, Section, Heading2, Button, BodyText, Heading4 } from '@/components/ui'
import { Package, Heart, Settings, LogOut } from 'lucide-react'

const menuItems = [
  { icon: Package, label: 'Orders', href: '/orders' },
  { icon: Heart, label: 'Wishlist', href: '/wishlist' },
  { icon: Settings, label: 'Settings', href: '/account/settings' },
]

export default function AccountPage() {
  return (
    <Section className="pt-32">
      <Container>
        <Heading2 className="mb-12">My Account</Heading2>

        <div className="grid lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <div className="space-y-4">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 p-4 border border-border hover:border-text transition-colors"
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </Link>
            ))}
            <button className="flex items-center gap-3 p-4 border border-border hover:border-primary w-full text-left text-primary">
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Welcome */}
              <div className="border border-border p-8">
                <Heading4 className="mb-2">Welcome back</Heading4>
                <BodyText className="mb-4">Manage your orders and account</BodyText>
                <Link href="/orders">
                  <Button variant="outline" size="small">View Orders</Button>
                </Link>
              </div>

              {/* Recent Orders */}
              <div className="border border-border p-8">
                <Heading4 className="mb-2">Recent Orders</Heading4>
                <BodyText className="mb-4">No recent orders</BodyText>
                <Link href="/orders">
                  <Button variant="outline" size="small">View All Orders</Button>
                </Link>
              </div>

              {/* Wishlist */}
              <div className="border border-border p-8">
                <Heading4 className="mb-2">Wishlist</Heading4>
                <BodyText className="mb-4">Your saved items</BodyText>
                <Link href="/wishlist">
                  <Button variant="outline" size="small">View Wishlist</Button>
                </Link>
              </div>

              {/* Addresses */}
              <div className="border border-border p-8">
                <Heading4 className="mb-2">Addresses</Heading4>
                <BodyText className="mb-4">No saved addresses</BodyText>
                <Button variant="outline" size="small">Add Address</Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}