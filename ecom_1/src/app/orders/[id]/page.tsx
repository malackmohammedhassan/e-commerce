'use client'

import { useEffect, useState, use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Container, Section, Heading2, Heading4, Button, BodyText, Label } from '@/components/ui'
import { ChevronLeft, Package } from 'lucide-react'
import { cn } from '@/lib/cn'

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

interface OrderData {
  id: string
  email: string
  firstName: string
  lastName: string
  address: string
  city: string
  postalCode: string
  country: string
  total: number
  status: string
  items: OrderItem[]
  createdAt: string
}

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'Pending', color: 'bg-amber-50 text-amber-700' },
  processing: { label: 'Processing', color: 'bg-blue-50 text-blue-700' },
  shipped: { label: 'Shipped', color: 'bg-purple-50 text-purple-700' },
  delivered: { label: 'Delivered', color: 'bg-green-50 text-green-700' },
  cancelled: { label: 'Cancelled', color: 'bg-red-50 text-red-700' },
}

const statusSteps = ['pending', 'processing', 'shipped', 'delivered']

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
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
            <p className="text-text-secondary">Loading order...</p>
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
            <Button variant="primary" href="/orders">
              Back to Orders
            </Button>
          </div>
        </Container>
      </Section>
    )
  }

  const statusInfo = statusConfig[order.status] || { label: order.status, color: 'bg-border text-text-secondary' }
  const currentStepIndex = statusSteps.indexOf(order.status)

  return (
    <Section className="pt-32">
      <Container>
        <Link href="/orders" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-8 transition-colors">
          <ChevronLeft size={16} />
          Back to Orders
        </Link>

        <div className="flex items-center justify-between mb-12">
          <div>
            <Heading2 className="mb-2">
              Order #<span className="font-mono">{order.id.slice(0, 8).toUpperCase()}</span>
            </Heading2>
            <p className="text-text-secondary">
              Placed on{' '}
              {new Date(order.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
          <span className={cn('text-xs uppercase tracking-widest px-4 py-2', statusInfo.color)}>
            {statusInfo.label}
          </span>
        </div>

        {/* Status Tracker */}
        <div className="border border-border p-8 mb-8">
          <Label className="block mb-6">Order Status</Label>
          <div className="flex items-center gap-2">
            {statusSteps.map((step, index) => {
              const stepStatus = statusConfig[step]
              const isComplete = index <= currentStepIndex
              const isCurrent = index === currentStepIndex
              return (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors',
                        isComplete ? 'bg-text text-white' : 'bg-border text-text-secondary'
                      )}
                    >
                      {index + 1}
                    </div>
                    <span
                      className={cn(
                        'text-xs mt-2 uppercase tracking-widest',
                        isCurrent ? 'text-text font-medium' : isComplete ? 'text-text-secondary' : 'text-text-secondary/50'
                      )}
                    >
                      {stepStatus?.label || step}
                    </span>
                  </div>
                  {index < statusSteps.length - 1 && (
                    <div className={cn('flex-1 h-px mx-4 mt-[-1.5rem]', isComplete ? 'bg-text' : 'bg-border')} />
                  )}
                </div>
              )
            })}
          </div>
          {order.status === 'cancelled' && (
            <p className="text-primary text-sm mt-6">This order has been cancelled.</p>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Shipping Address */}
          <div className="border border-border p-8">
            <Label className="block mb-4">Shipping Address</Label>
            <p className="text-sm text-text-secondary leading-relaxed">
              {order.firstName} {order.lastName}<br />
              {order.address}<br />
              {order.city}, {order.postalCode}<br />
              {order.email}
            </p>
          </div>

          {/* Order Total */}
          <div className="border border-border p-8">
            <Label className="block mb-4">Order Total</Label>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">
                  Items ({order.items.reduce((s, i) => s + i.quantity, 0)})
                </span>
                <span>${order.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Shipping</span>
                <span>{order.total >= 200 ? 'Free' : '$15.00'}</span>
              </div>
              <div className="flex justify-between font-medium pt-2 border-t border-border">
                <span>Total</span>
                <span className="font-heading text-xl">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="border border-border p-8 mt-8">
          <Label className="block mb-6">Items</Label>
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
        </div>

        <div className="mt-8">
          <Button variant="outline" href="/shop">
            Continue Shopping
          </Button>
        </div>
      </Container>
    </Section>
  )
}
