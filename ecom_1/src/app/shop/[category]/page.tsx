'use client'

import { useState, use } from 'react'
import { notFound } from 'next/navigation'
import { Container, Section, Heading2, Button } from '@/components/ui'
import { ProductGrid, FilterSidebar, SortDropdown } from '@/components/commerce'
import { products, categories } from '@/data/products'
import { cn } from '@/lib/cn'
import { SlidersHorizontal } from 'lucide-react'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name' },
]

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params)
  const categoryData = categories.find((c) => c.slug === category)
  const [sortBy, setSortBy] = useState('featured')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  if (!categoryData) {
    notFound()
  }

  const categoryProducts = products.filter((p) => p.category === categoryData.name)

  const sortedProducts = [...categoryProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'name':
        return a.name.localeCompare(b.name)
      default:
        return a.featured ? -1 : 1
    }
  })

  return (
    <>
      {/* Category Banner */}
      <div className="pt-32 pb-16 bg-border">
        <Container>
          <nav className="mb-6">
            <ol className="flex items-center gap-2 text-sm">
              <li><a href="/" className="text-text-secondary hover:text-text">Home</a></li>
              <li><span className="text-text-secondary">/</span></li>
              <li><a href="/shop" className="text-text-secondary hover:text-text">Shop</a></li>
              <li><span className="text-text-secondary">/</span></li>
              <li className="text-text">{categoryData.name}</li>
            </ol>
          </nav>
          <Heading2>{categoryData.name}</Heading2>
          {categoryData.description && (
            <p className="text-text-secondary mt-4 max-w-xl">{categoryData.description}</p>
          )}
        </Container>
      </div>

      <Section>
        <Container>
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="flex items-center gap-2 lg:hidden text-sm uppercase tracking-widest"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>
              <span className="text-sm text-text-secondary">
                {sortedProducts.length} products
              </span>
            </div>
            <SortDropdown
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              className="hidden lg:block"
            />
          </div>

          {/* Main Content */}
          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-32">
                <h3 className="font-heading text-xl mb-6">Filters</h3>
                {/* Filter sections would go here */}
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {sortedProducts.length > 0 ? (
                <ProductGrid products={sortedProducts} columns={3} />
              ) : (
                <div className="text-center py-16">
                  <p className="text-text-secondary mb-6">No products found in this category</p>
                  <Button variant="outline" href="/shop">
                    View All Products
                  </Button>
                </div>
              )}
            </div>
          </div>

          <FilterSidebar
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            filters={[]}
            selectedFilters={{}}
            onFilterChange={() => {}}
            onClearAll={() => {}}
          />
        </Container>
      </Section>
    </>
  )
}