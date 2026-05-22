'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Heart, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useCartStore } from '@/store'

interface ProductCardProps {
  id: string
  name: string
  slug: string
  price: number
  compareAtPrice?: number | null
  images: string[]
  category: string
  tags: string[]
  className?: string
}

export function ProductCard({
  id,
  name,
  slug,
  price,
  compareAtPrice,
  images,
  category,
  className,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const { addItem } = useCartStore()

  const primaryImage = images[0] || '/placeholder.svg'
  const secondaryImage = images[1] || primaryImage

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: `${id}-quick-${Date.now()}`,
      productId: id,
      name,
      price,
      quantity: 1,
      image: primaryImage,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1500)
  }

  return (
    <div
      className={cn('group', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <Link href={`/product/${slug}`} className="block relative overflow-hidden">
        <div className="aspect-[3/4] bg-border relative">
          {/* Primary Image */}
          <div
            className={cn(
              'absolute inset-0 transition-opacity duration-700',
              isHovered ? 'opacity-0' : 'opacity-100'
            )}
          >
            <Image
              src={primaryImage}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
          {/* Secondary Image */}
          <div
            className={cn(
              'absolute inset-0 transition-opacity duration-700',
              isHovered ? 'opacity-100' : 'opacity-0'
            )}
          >
            <Image
              src={secondaryImage}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
        </div>

        {/* Badges */}
        {compareAtPrice && (
          <span className="absolute top-4 left-4 bg-primary text-white text-xs tracking-widest px-3 py-1 uppercase">
            Sale
          </span>
        )}

        {/* Quick Actions */}
        <div
          className={cn(
            'absolute bottom-4 right-4 flex flex-col gap-2 transition-all duration-500',
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsWishlisted(!isWishlisted)
            }}
            className="w-10 h-10 bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart size={18} className={cn(isWishlisted && 'fill-current')} />
          </button>
          <button
            onClick={handleQuickAdd}
            className={cn(
              'w-10 h-10 flex items-center justify-center transition-colors',
              isAdded ? 'bg-green-600 text-white' : 'bg-white hover:bg-primary hover:text-white'
            )}
            aria-label="Quick add to cart"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-4 space-y-2">
        <Link href={`/product/${slug}`}>
          <h3 className="text-sm font-medium hover:text-primary transition-colors line-clamp-1">
            {name}
          </h3>
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-sm">${price.toFixed(2)}</span>
          {compareAtPrice && (
            <span className="text-sm text-text-secondary line-through">
              ${compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>
        <p className="text-xs text-text-secondary">{category}</p>
      </div>
    </div>
  )
}