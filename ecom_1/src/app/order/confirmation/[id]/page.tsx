'use client'

import { useEffect, useState, use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Container, Section, Heading2, Heading4, Button, BodyText, Label } from '@/components/ui'
import { CheckCircle, Package } from 'lucide-react'

interface OrderData {
  id: string
  email: string
  firstName: string
  lastName: string
  total: number
  status: string
  items: Array<{
    id: string
    name: string
    price: number
    quantity: number
    image: string
  }>
  createdAt: string
}

export default function OrderConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [order, setOrder] = useState<OrderData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setOrder(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <Section className="pt-32">
        <Container>
          <div className="text-center py-20">
            <Package size={48} className="mx-auto text-border animate-pulse mb-4" />
            <p className="text-text-secondary">Loading your order...</p>
          </div>
        </Container>
      </Section>
    )
  }

  if (!order) {
    return (
      <Section className="pt-32">
        <Container>
          <div className="text-center py-20">
            <Heading4 className="mb-4">Order not found</Heading4>
            <BodyText className="mb-8">We could not find this order.</BodyText>
            <Button variant="primary" href="/shop">
              Continue Shopping
            </Button>
          </div>
        </Container>
      </Section>
    )
  }

  return (
    <>
      <Section className="pt-32">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-16">
            <CheckCircle size={64} className="mx-auto text-green-600 mb-6" />
            <Heading2 className="mb-4">Order Confirmed!</Heading2>
            <BodyText className="mb-2">
              Thank you, {order.firstName}. Your order has been placed.
            </BodyText>
            <BodyText className="text-text-secondary">
              A confirmation email will be sent to <strong>{order.email}</strong>
            </BodyText>
          </div>

          <div className="max-w-2xl mx-auto space-y-8">
            {/* Order Info */}
            <div className="border border-border p-8">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <Label className="block mb-2">Order Number</Label>
                  <p className="text-sm font-mono">#{order.id.slice(0, 8).toUpperCase()}</p>
                </div>
                <div>
                  <Label className="block mb-2">Status</Label>
                  <span className="inline-block px-3 py-1 bg-green-50 text-green-700 text-xs uppercase tracking-widest">
                    {order.status}
                  </span>
                </div>
                <div>
                  <Label className="block mb-2">Date</Label>
                  <p className="text-sm">
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <Label className="block mb-2">Total</Label>
                  <p className="text-lg font-medium">${order.total.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="border border-border p-8">
              <Label className="block mb-6">Items Ordered</Label>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="w-20 h-24 bg-border relative flex-shrink-0">
                      <Image
                        src={item.image || '/placeholder.jpg'}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium line-clamp-1">{item.name}</p>
                      <p className="text-sm text-text-secondary">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-4 mt-4 border-t border-border">
                <span className="font-medium">Total</span>
                <span className="font-heading text-xl">${order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" href="/orders" size="large">
                View All Orders
              </Button>
              <Button variant="outline" href="/shop" size="large">
                Continue Shopping
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
