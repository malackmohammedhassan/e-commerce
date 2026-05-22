'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/cn'

interface SearchResult {
  id: string
  name: string
  slug: string
  price: number
  image: string
  category: string
}

interface SearchBarProps {
  onSearch?: (query: string) => void
  results?: SearchResult[]
  className?: string
}

export function SearchBar({ onSearch, results = [], className }: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (query.length > 2 && onSearch) {
      onSearch(query)
      setIsOpen(true)
    } else {
      setIsOpen(false)
    }
  }, [query, onSearch])

  const handleClear = () => {
    setQuery('')
    setIsOpen(false)
    inputRef.current?.focus()
  }

  return (
    <div className={cn('relative', className)}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full pl-10 pr-10 py-3 border border-border text-sm placeholder:text-text-secondary focus:outline-none focus:border-text transition-colors"
        />
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-border max-h-96 overflow-y-auto z-50">
          {results.map((result) => (
            <Link
              key={result.id}
              href={`/product/${result.slug}`}
              onClick={() => {
                setIsOpen(false)
                setQuery('')
              }}
              className="flex items-center gap-4 p-4 hover:bg-border transition-colors"
            >
              <div className="w-16 h-20 bg-border relative flex-shrink-0">
                <Image
                  src={result.image}
                  alt={result.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="text-sm font-medium">{result.name}</h4>
                <p className="text-sm text-text-secondary">{result.category}</p>
                <p className="text-sm mt-1">${result.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
          <div className="p-4 border-t border-border">
            <Link
              href={`/search?q=${query}`}
              onClick={() => {
                setIsOpen(false)
                setQuery('')
              }}
              className="text-sm text-primary hover:underline"
            >
              View all results
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}