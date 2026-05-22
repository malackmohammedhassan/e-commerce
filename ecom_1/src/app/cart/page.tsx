'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Container, Section, Heading2, Button, BodyText, Heading4 } from '@/components/ui'
import { QuantitySelector } from '@/components/commerce'
import { useCartStore } from '@/store'
import { Trash2, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/cn'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal, getItemCount } = useCartStore()

  const itemCount = getItemCount()
  const subtotal = getTotal()
  const shipping = subtotal >= 200 ? 0 : 15
  const total = subtotal + shipping

  return (
    <>
      <Section className="pt-32">
        <Container>
          <Heading2 className="mb-12">Shopping Cart</Heading2>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag size={64} className="mx-auto text-border mb-6" />
              <Heading4 className="mb-4">Your cart is empty</Heading4>
              <BodyText className="mb-8">Your cart is empty. Time to fix that.</BodyText>
              <Button variant="primary" href="/shop">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="border-b border-border pb-4 mb-6 hidden md:grid grid-cols-12 gap-4 text-sm text-text-secondary uppercase tracking-widest">
                  <div className="col-span-5">Product</div>
                  <div className="col-span-2">Price</div>
                  <div className="col-span-3">Quantity</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>

                <div className="space-y-8">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="grid md:grid-cols-12 gap-4 items-center pb-8 border-b border-border"
                    >
                      {/* Product */}
                      <div className="md:col-span-5 flex gap-4">
                        <div className="w-24 h-28 bg-border relative flex-shrink-0">
                          <Image
                            src={item.image || '/placeholder.jpg'}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/product/${item.productId}`}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            {item.name}
                          </Link>
                          <p className="text-sm text-text-secondary mt-1">${item.price.toFixed(2)}</p>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="md:col-span-2 hidden md:block">
                        <span className="text-text-secondary">${item.price.toFixed(2)}</span>
                      </div>

                      {/* Quantity */}
                      <div className="md:col-span-3">
                        <QuantitySelector
                          quantity={item.quantity}
                          onChange={(qty) => updateQuantity(item.id, qty)}
                          max={10}
                          className="md:hidden"
                        />
                        <div className="hidden md:flex items-center border border-border w-fit">
                          <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-10 h-10 flex items-center justify-center hover:bg-border"
                          >
                            -
                          </button>
                          <span className="w-10 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center hover:bg-border"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Total */}
                      <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4">
                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-text-secondary hover:text-primary transition-colors md:static"
                          aria-label="Remove item"
                        >
                          <Trash2 size={18} className="md:hidden" />
                        </button>
                      </div>

                      {/* Mobile Actions */}
                      <div className="md:hidden flex justify-between items-center mt-4">
                        <QuantitySelector
                          quantity={item.quantity}
                          onChange={(qty) => updateQuantity(item.id, qty)}
                          max={10}
                        />
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-text-secondary hover:text-primary transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Button variant="outline" href="/shop">
                    Continue Shopping
                  </Button>
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <div className="bg-border/50 p-8 sticky top-32">
                  <h3 className="font-heading text-xl mb-6">Order Summary</h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Subtotal ({itemCount} items)</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Shipping</span>
                      <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    {subtotal < 200 && (
                      <p className="text-xs text-text-secondary">
                        Add ${(200 - subtotal).toFixed(2)} more for free shipping.
                      </p>
                    )}
                  </div>

                  {/* Coupon */}
                  <div className="mb-6">
                    <label className="text-sm text-text-secondary mb-2 block">Gift card or discount code</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter code"
                        className="flex-1 px-4 py-3 border border-border text-sm"
                      />
                      <Button variant="outline" size="small">
                        Apply
                      </Button>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 mb-8">
                    <div className="flex justify-between text-lg font-medium">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button variant="primary" size="large" href="/checkout" className="w-full">
                    Proceed to Checkout
                  </Button>

                  <p className="text-xs text-text-secondary text-center mt-4">
                    Secure checkout. Free returns within 30 days.
                  </p>
                </div>
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  )
}