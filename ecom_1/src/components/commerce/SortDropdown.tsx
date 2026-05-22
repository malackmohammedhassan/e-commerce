'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

interface SortOption {
  value: string
  label: string
}

interface SortDropdownProps {
  options: SortOption[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function SortDropdown({ options, value, onChange, className }: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedOption = options.find((opt) => opt.value === value)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={dropdownRef} className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 border border-border text-sm min-w-[180px] justify-between hover:border-text transition-colors"
      >
        <span>Sort: {selectedOption?.label || 'Featured'}</span>
        <ChevronDown
          size={16}
          className={cn('transition-transform duration-300', isOpen && 'rotate-180')}
        />
      </button>

      <div
        className={cn(
          'absolute right-0 top-full mt-2 w-full bg-white border border-border z-10 transition-all duration-300',
          isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
        )}
      >
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => {
              onChange(option.value)
              setIsOpen(false)
            }}
            className={cn(
              'w-full text-left px-4 py-3 text-sm hover:bg-border transition-colors',
              value === option.value && 'bg-border font-medium'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}