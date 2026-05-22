'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Container, Section, Heading2, Button, BodyText, Heading4 } from '@/components/ui'
import { useCartStore } from '@/store'
import { getSessionId } from '@/lib/session'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, ChevronLeft, CreditCard, Package, Truck } from 'lucide-react'
import { cn } from '@/lib/cn'

type Step = 'shipping' | 'payment' | 'review'

const steps: { id: Step; label: string; icon: typeof Truck }[] = [
  { id: 'shipping', label: 'Shipping', icon: Truck },
  { id: 'payment', label: 'Payment', icon: CreditCard },
  { id: 'review', label: 'Review', icon: Package },
]

const shippingSchema = z.object({
  email: z.string().email('Valid email required'),
  firstName: z.string().min(1, 'First name required'),
  lastName: z.string().min(1, 'Last name required'),
  address: z.string().min(1, 'Address required'),
  city: z.string().min(1, 'City required'),
  postalCode: z.string().min(1, 'Postal code required'),
  country: z.string().min(1, 'Country required'),
  phone: z.string().min(1, 'Phone required'),
})

const paymentSchema = z.object({
  cardNumber: z
    .string()
    .min(16, 'Must be 16 digits')
    .max(19)
    .regex(/^[\d\s-]+$/, 'Invalid card number'),
  cardExpiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY format'),
  cardCvc: z.string().regex(/^\d{3,4}$/, 'Invalid CVC'),
})

type ShippingData = z.infer<typeof shippingSchema>
type PaymentData = z.infer<typeof paymentSchema>

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotal, clearCart } = useCartStore()
  const [currentStep, setCurrentStep] = useState<Step>('shipping')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const subtotal = getTotal()
  const shipping = subtotal >= 200 ? 0 : 15
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const shippingForm = useForm<ShippingData>({
    resolver: zodResolver(shippingSchema),
    defaultValues: { country: 'US' },
  })

  const paymentForm = useForm<PaymentData>({
    resolver: zodResolver(paymentSchema),
  })

  const handleShippingSubmit = shippingForm.handleSubmit(() => {
    setCurrentStep('payment')
  })

  const handlePaymentSubmit = paymentForm.handleSubmit(() => {
    setCurrentStep('review')
  })

  const handlePlaceOrder = async () => {
    const shippingData = shippingForm.getValues()
    const paymentData = paymentForm.getValues()

    const shippingValid = await shippingForm.trigger()
    const paymentValid = await paymentForm.trigger()
    if (!shippingValid || !paymentValid) {
      setCurrentStep(shippingValid ? 'payment' : 'shipping')
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: getSessionId(),
          email: shippingData.email,
          firstName: shippingData.firstName,
          lastName: shippingData.lastName,
          address: shippingData.address,
          city: shippingData.city,
          postalCode: shippingData.postalCode,
          country: shippingData.country,
          items: items.map((item) => ({
            id: item.id,
            productId: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
          total,
        }),
      })

      if (!res.ok) throw new Error('Failed to create order')

      const order = await res.json()
      clearCart()
      router.push(`/order/confirmation/${order.id}`)
    } catch (error) {
      console.error('Order failed:', error)
      alert('Something went wrong placing your order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)

  if (items.length === 0) {
    return (
      <Section className="pt-32">
        <Container>
          <div className="text-center py-20">
            <Heading4 className="mb-4">Your cart is empty</Heading4>
            <BodyText className="mb-8">Add some items to continue to checkout</BodyText>
            <Button variant="primary" href="/shop">
              Shop Now
            </Button>
          </div>
        </Container>
      </Section>
    )
  }

  return (
    <Section className="pt-32">
      <Container>
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-8 transition-colors">
          <ChevronLeft size={16} />
          Back to Cart
        </Link>

        <Heading2 className="mb-8">Checkout</Heading2>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
                  index <= currentStepIndex
                    ? 'bg-text text-white'
                    : 'bg-border text-text-secondary'
                )}
              >
                {index < currentStepIndex ? (
                  <Check size={18} />
                ) : (
                  <step.icon size={18} />
                )}
              </div>
              <span
                className={cn(
                  'ml-3 text-sm uppercase tracking-widest hidden sm:inline',
                  index <= currentStepIndex ? 'text-text' : 'text-text-secondary'
                )}
              >
                {step.label}
              </span>
              {index < steps.length - 1 && (
                <div className={cn(
                  'w-16 lg:w-24 h-px mx-4',
                  index < currentStepIndex ? 'bg-text' : 'bg-border'
                )} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            {/* Shipping Step */}
            {currentStep === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="space-y-6">
                <h3 className="font-heading text-xl">Shipping Information</h3>

                <div>
                  <label htmlFor="email" className="block text-sm mb-2">Email</label>
                  <input
                    id="email"
                    type="email"
                    {...shippingForm.register('email')}
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                  />
                  {shippingForm.formState.errors.email && (
                    <p className="text-primary text-xs mt-1">{shippingForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm mb-2">First Name</label>
                    <input
                      id="firstName"
                      type="text"
                      {...shippingForm.register('firstName')}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                    />
                    {shippingForm.formState.errors.firstName && (
                      <p className="text-primary text-xs mt-1">{shippingForm.formState.errors.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm mb-2">Last Name</label>
                    <input
                      id="lastName"
                      type="text"
                      {...shippingForm.register('lastName')}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                    />
                    {shippingForm.formState.errors.lastName && (
                      <p className="text-primary text-xs mt-1">{shippingForm.formState.errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm mb-2">Address</label>
                  <input
                    id="address"
                    type="text"
                    {...shippingForm.register('address')}
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                  />
                  {shippingForm.formState.errors.address && (
                    <p className="text-primary text-xs mt-1">{shippingForm.formState.errors.address.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm mb-2">City</label>
                    <input
                      id="city"
                      type="text"
                      {...shippingForm.register('city')}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                    />
                    {shippingForm.formState.errors.city && (
                      <p className="text-primary text-xs mt-1">{shippingForm.formState.errors.city.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="postalCode" className="block text-sm mb-2">Postal Code</label>
                    <input
                      id="postalCode"
                      type="text"
                      {...shippingForm.register('postalCode')}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                    />
                    {shippingForm.formState.errors.postalCode && (
                      <p className="text-primary text-xs mt-1">{shippingForm.formState.errors.postalCode.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm mb-2">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    {...shippingForm.register('phone')}
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                  />
                  {shippingForm.formState.errors.phone && (
                    <p className="text-primary text-xs mt-1">{shippingForm.formState.errors.phone.message}</p>
                  )}
                </div>

                <Button type="submit" variant="primary" size="large" className="w-full">
                  Continue to Payment
                </Button>
              </form>
            )}

            {/* Payment Step */}
            {currentStep === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <h3 className="font-heading text-xl">Payment Method</h3>

                <div className="p-4 border border-border">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="payment" defaultChecked className="w-4 h-4 accent-text" />
                    <span>Credit / Debit Card</span>
                  </label>
                </div>

                <div>
                  <label htmlFor="cardNumber" className="block text-sm mb-2">Card Number</label>
                  <input
                    id="cardNumber"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    {...paymentForm.register('cardNumber')}
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                  />
                  {paymentForm.formState.errors.cardNumber && (
                    <p className="text-primary text-xs mt-1">{paymentForm.formState.errors.cardNumber.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cardExpiry" className="block text-sm mb-2">Expiry Date</label>
                    <input
                      id="cardExpiry"
                      type="text"
                      placeholder="MM/YY"
                      {...paymentForm.register('cardExpiry')}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                    />
                    {paymentForm.formState.errors.cardExpiry && (
                      <p className="text-primary text-xs mt-1">{paymentForm.formState.errors.cardExpiry.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="cardCvc" className="block text-sm mb-2">CVC</label>
                    <input
                      id="cardCvc"
                      type="text"
                      placeholder="123"
                      {...paymentForm.register('cardCvc')}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-text"
                    />
                    {paymentForm.formState.errors.cardCvc && (
                      <p className="text-primary text-xs mt-1">{paymentForm.formState.errors.cardCvc.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep('shipping')}
                  >
                    Back
                  </Button>
                  <Button type="submit" variant="primary" size="large" className="flex-1">
                    Review Order
                  </Button>
                </div>
              </form>
            )}

            {/* Review Step */}
            {currentStep === 'review' && (
              <div className="space-y-6">
                <h3 className="font-heading text-xl">Review Your Order</h3>

                <div className="border border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium">Shipping Address</h4>
                    <button
                      onClick={() => setCurrentStep('shipping')}
                      className="text-xs text-primary hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="text-text-secondary text-sm">
                    {shippingForm.getValues('firstName')} {shippingForm.getValues('lastName')}<br />
                    {shippingForm.getValues('address')}<br />
                    {shippingForm.getValues('city')}, {shippingForm.getValues('postalCode')}<br />
                    {shippingForm.getValues('email')}<br />
                    {shippingForm.getValues('phone')}
                  </p>
                </div>

                <div className="border border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium">Payment Method</h4>
                    <button
                      onClick={() => setCurrentStep('payment')}
                      className="text-xs text-primary hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="text-text-secondary text-sm">
                    Card ending in {paymentForm.getValues('cardNumber')?.slice(-4)}
                  </p>
                </div>

                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 border border-border">
                      <div className="w-16 h-20 bg-border relative flex-shrink-0">
                        <Image
                          src={item.image || '/placeholder.jpg'}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                        <p className="text-xs text-text-secondary">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep('payment')}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="large"
                    className="flex-1"
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Processing...' : `Place Order — $${total.toFixed(2)}`}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="order-1 lg:order-2">
            <div className="bg-border/50 p-6 sticky top-32">
              <h3 className="font-heading text-lg mb-4">Order Summary</h3>

              <div className="space-y-4 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-20 bg-border relative flex-shrink-0">
                      <Image
                        src={item.image || '/placeholder.jpg'}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                      <p className="text-sm text-text-secondary">Qty: {item.quantity}</p>
                      <p className="text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-medium pt-2 border-t border-border">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
