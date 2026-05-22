'use client'

import { useState } from 'react'
import { Heart, Truck, RotateCcw, Shield } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button, Heading2, BodyText, Label } from '@/components/ui'
import { useCartStore } from '@/store'

interface ProductInfoProps {
  productId: string
  name: string
  price: number
  compareAtPrice?: number | null
  description: string
  sizes: string[]
  colors?: string[]
  inventory: number
  image?: string
  sku?: string
}

export function ProductInfo({
  productId,
  name,
  price,
  compareAtPrice,
  description,
  sizes,
  colors,
  inventory,
  image,
  sku,
}: ProductInfoProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(colors?.[0] || null)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const { addItem } = useCartStore()

  const isInStock = inventory > 0

  const handleAddToCart = () => {
    if (!selectedSize || !isInStock) return

    addItem({
      id: `${productId}-${selectedSize}-${Date.now()}`,
      productId,
      name: selectedSize ? `${name} - ${selectedSize}` : name,
      price,
      quantity,
      image: image || '/placeholder.svg',
    })

    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="space-y-8">
      {/* Product Name & Price */}
      <div>
        <Heading2 className="text-3xl md:text-4xl mb-4">{name}</Heading2>
        <div className="flex items-center gap-4">
          <span className="text-2xl font-medium">${price.toFixed(2)}</span>
          {compareAtPrice && (
            <span className="text-lg text-text-secondary line-through">
              ${compareAtPrice.toFixed(2)}
            </span>
          )}
          {compareAtPrice && (
            <span className="bg-primary text-white text-xs px-2 py-1">
              {Math.round(((compareAtPrice - price) / compareAtPrice) * 100)}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <BodyText>{description}</BodyText>

      {/* SKU */}
      {sku && (
        <div className="text-xs text-text-secondary">
          SKU: <span className="text-text">{sku}</span>
        </div>
      )}

      {/* Size Selector */}
      <div>
        <Label className="mb-3 block">Select Size</Label>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={cn(
                'min-w-[50px] px-4 py-3 border text-sm transition-all duration-300',
                selectedSize === size
                  ? 'border-text bg-text text-white'
                  : 'border-border hover:border-text'
              )}
            >
              {size}
            </button>
          ))}
        </div>
        <a href="/size-guide" className="text-xs text-primary mt-2 inline-block hover:underline">
          Size Guide
        </a>
      </div>

      {/* Color Selector */}
      {colors && colors.length > 0 && (
        <div>
          <Label className="mb-3 block">
            Color: <span className="text-text">{selectedColor}</span>
          </Label>
          <div className="flex gap-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={cn(
                  'w-10 h-10 rounded-full border-2 transition-all duration-300',
                  selectedColor === color ? 'border-text' : 'border-transparent'
                )}
                style={{ backgroundColor: color.toLowerCase() }}
                aria-label={color}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <Label className="mb-3 block">Quantity</Label>
        <div className="flex items-center border border-border w-fit">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-12 h-12 flex items-center justify-center hover:bg-border transition-colors"
          >
            -
          </button>
          <span className="w-12 h-12 flex items-center justify-center font-medium">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(Math.min(inventory, quantity + 1))}
            className="w-12 h-12 flex items-center justify-center hover:bg-border transition-colors"
          >
            +
          </button>
        </div>
        {inventory <= 5 && inventory > 0 && (
          <p className="text-xs text-primary mt-2">Only {inventory} left in stock</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          variant="primary"
          size="large"
          className="flex-1"
          disabled={!isInStock || !selectedSize}
          onClick={handleAddToCart}
        >
          {!isInStock ? 'Out of Stock' : isAdded ? 'Added!' : 'Add to Cart'}
        </Button>
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className={cn(
            'w-16 h-16 border flex items-center justify-center transition-all duration-300',
            isWishlisted ? 'bg-primary border-primary text-white' : 'border-border hover:border-text'
          )}
          aria-label="Add to wishlist"
        >
          <Heart size={20} className={cn(isWishlisted && 'fill-current')} />
        </button>
      </div>

      {/* Stock Status */}
      <p className={cn('text-sm', isInStock ? 'text-green-600' : 'text-primary')}>
        {isInStock ? 'In Stock' : 'Out of Stock'}
      </p>

      {/* Shipping Info */}
      <div className="space-y-4 pt-6 border-t border-border">
        <div className="flex items-center gap-4 text-sm">
          <Truck size={18} className="text-text-secondary" />
          <span>Free shipping on orders over $200</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <RotateCcw size={18} className="text-text-secondary" />
          <span>Free 30-day returns</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <Shield size={18} className="text-text-secondary" />
          <span>2-year warranty included</span>
        </div>
      </div>
    </div>
  )
}