'use client'

import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'

interface QuantitySelectorProps {
  quantity: number
  onChange: (quantity: number) => void
  min?: number
  max?: number
  className?: string
}

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
  className,
}: QuantitySelectorProps) {
  return (
    <div className={cn('flex items-center border border-border w-fit', className)}>
      <button
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        className={cn(
          'w-10 h-10 flex items-center justify-center transition-colors',
          quantity <= min ? 'text-border cursor-not-allowed' : 'hover:bg-border'
        )}
      >
        <Minus size={16} />
      </button>
      <span className="w-12 h-10 flex items-center justify-center font-medium border-x border-border">
        {quantity}
      </span>
      <button
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        className={cn(
          'w-10 h-10 flex items-center justify-center transition-colors',
          quantity >= max ? 'text-border cursor-not-allowed' : 'hover:bg-border'
        )}
      >
        <Plus size={16} />
      </button>
    </div>
  )
}