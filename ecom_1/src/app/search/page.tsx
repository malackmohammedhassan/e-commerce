'use client'

import { Suspense, useState, useEffect, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Container, Section, Heading2, Button, BodyText, Heading4 } from '@/components/ui'
import { ProductGrid } from '@/components/commerce'
import { searchProducts } from '@/data/products'
import { Search, X } from 'lucide-react'

function SearchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get('q') || ''
  const [searchQuery, setSearchQuery] = useState(query)
  const [results, setResults] = useState(query ? searchProducts(query) : [])

  const performSearch = useCallback((q: string) => {
    setResults(q ? searchProducts(q) : [])
  }, [])

  useEffect(() => {
    performSearch(query)
  }, [query, performSearch])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleClear = () => {
    setSearchQuery('')
    setResults([])
    router.push('/search')
  }

  return (
    <Section className="pt-32">
      <Container>
        <Heading2 className="mb-8">Search</Heading2>

        <form onSubmit={handleSearch} className="max-w-xl mb-12">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-12 pr-12 py-4 border border-border focus:outline-none focus:border-text text-lg"
            />
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </form>

        {query && (
          <>
            <p className="text-text-secondary mb-8">
              {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
            </p>

            {results.length > 0 ? (
              <ProductGrid products={results} columns={3} />
            ) : (
              <div className="text-center py-16">
                <Heading4 className="mb-4">No results found</Heading4>
                <BodyText className="mb-8">Try a different search term or browse our collections</BodyText>
                <Button variant="outline" href="/shop">
                  View All Products
                </Button>
              </div>
            )}
          </>
        )}

        {!query && (
          <div className="text-center py-16">
            <Search size={48} className="mx-auto text-border mb-4" />
            <Heading4 className="mb-4">Start searching</Heading4>
            <BodyText>Search for products by name, category, or keyword</BodyText>
          </div>
        )}
      </Container>
    </Section>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <Section className="pt-32">
        <Container>
          <div className="text-center py-20">
            <Search size={48} className="mx-auto text-border mb-4" />
            <p className="text-text-secondary">Loading...</p>
          </div>
        </Container>
      </Section>
    }>
      <SearchContent />
    </Suspense>
  )
}
