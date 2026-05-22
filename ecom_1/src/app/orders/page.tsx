'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Container, Section, Heading2, Button, BodyText, Heading4, Label } from '@/components/ui'
import { Package, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { getSessionId } from '@/lib/session'

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

interface Order {
  id: string
  total: number
  status: string
  items: OrderItem[]
  createdAt: string
}

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700',
  processing: 'bg-blue-50 text-blue-700',
  shipped: 'bg-purple-50 text-purple-700',
  delivered: 'bg-green-50 text-green-700',
  cancelled: 'bg-red-50 text-red-700',
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const sessionId = getSessionId()
    if (!sessionId) {
      setLoading(false)
      return
    }

    fetch(`/api/orders?sessionId=${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        setOrders(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <Section className="pt-32">
      <Container>
        <Heading2 className="mb-12">My Orders</Heading2>

        {loading ? (
          <div className="text-center py-20">
            <Package size={48} className="mx-auto text-border animate-pulse mb-4" />
            <p className="text-text-secondary">Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <Package size={64} className="mx-auto text-border mb-6" />
            <Heading4 className="mb-4">No orders yet</Heading4>
            <BodyText className="mb-8">Once you place an order, it will appear here</BodyText>
            <Button variant="primary" href="/shop">
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="max-w-3xl space-y-6">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                className="block border border-border p-6 hover:border-text transition-colors group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-medium">
                      Order #<span className="font-mono">{order.id.slice(0, 8).toUpperCase()}</span>
                    </p>
                    <p className="text-sm text-text-secondary mt-1">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        'text-xs uppercase tracking-widest px-3 py-1',
                        statusStyles[order.status] || 'bg-border text-text-secondary'
                      )}
                    >
                      {order.status}
                    </span>
                    <ChevronRight size={18} className="text-text-secondary group-hover:text-text transition-colors" />
                  </div>
                </div>

                <div className="flex gap-3">
                  {order.items.slice(0, 4).map((item, index) => (
                    <div key={index} className="w-16 h-20 bg-border relative flex-shrink-0">
                      <Image
                        src={item.image || '/placeholder.jpg'}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                  {order.items.length > 4 && (
                    <div className="w-16 h-20 bg-border flex items-center justify-center text-sm text-text-secondary">
                      +{order.items.length - 4}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                  <span className="text-sm text-text-secondary">
                    {order.items.reduce((sum, i) => sum + i.quantity, 0)} item{order.items.reduce((sum, i) => sum + i.quantity, 0) !== 1 ? 's' : ''}
                  </span>
                  <span className="font-medium">${order.total.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </Section>
  )
}