'use client'

import { useState } from 'react'
import { Container, Section, Heading2, Button, Label } from '@/components/ui'
import { ProductGrid, FilterSidebar, SortDropdown, CategoryBanner } from '@/components/commerce'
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

const filterSections = [
  {
    id: 'category',
    name: 'Category',
    options: categories.map((c) => ({ value: c.slug, label: c.name })),
  },
  {
    id: 'price',
    name: 'Price',
    options: [
      { value: 'under-200', label: 'Under $200' },
      { value: '200-400', label: '$200 - $400' },
      { value: '400-600', label: '$400 - $600' },
      { value: 'over-600', label: 'Over $600' },
    ],
  },
  {
    id: 'size',
    name: 'Size',
    options: [
      { value: '7', label: '7', count: 5 },
      { value: '8', label: '8', count: 8 },
      { value: '9', label: '9', count: 12 },
      { value: '10', label: '10', count: 10 },
      { value: '11', label: '11', count: 7 },
      { value: '12', label: '12', count: 4 },
    ],
  },
  {
    id: 'availability',
    name: 'Availability',
    options: [
      { value: 'in-stock', label: 'In Stock' },
      { value: 'pre-order', label: 'Pre-Order' },
    ],
  },
]

export default function ShopPage() {
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({})
  const [sortBy, setSortBy] = useState('featured')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const handleFilterChange = (sectionId: string, value: string) => {
    setSelectedFilters((prev) => {
      const current = prev[sectionId] || []
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      return { ...prev, [sectionId]: updated }
    })
  }

  const handleClearFilters = () => {
    setSelectedFilters({})
    setActiveCategory(null)
  }

  const filteredProducts = products.filter((product) => {
    if (activeCategory) {
      const category = categories.find((c) => c.slug === activeCategory)
      if (category && product.category !== category.name) return false
    }
    return true
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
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
      <CategoryBanner
        title="Shop All"
        description="Premium footwear for the modern wardrobe. Sharp silhouettes, premium materials, everyday impact."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }]}
      />

      <Section>
        <Container>
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-6 mb-8 border-b border-border">
            <button
              onClick={() => setActiveCategory(null)}
              className={cn(
                'px-6 py-3 text-sm uppercase tracking-widest whitespace-nowrap transition-colors',
                activeCategory === null
                  ? 'bg-text text-white'
                  : 'border border-border hover:border-text'
              )}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.slug)}
                className={cn(
                  'px-6 py-3 text-sm uppercase tracking-widest whitespace-nowrap transition-colors',
                  activeCategory === category.slug
                    ? 'bg-text text-white'
                    : 'border border-border hover:border-text'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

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
              <FilterSidebar
                isOpen={false}
                onClose={() => {}}
                filters={filterSections}
                selectedFilters={selectedFilters}
                onFilterChange={handleFilterChange}
                onClearAll={handleClearFilters}
              />
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              <ProductGrid products={sortedProducts} columns={3} />

              {/* Load More */}
              {sortedProducts.length > 0 && (
                <div className="text-center mt-16">
                  <Button variant="outline" size="large">
                    Load More
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          <FilterSidebar
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            filters={filterSections}
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
            onClearAll={handleClearFilters}
          />
        </Container>
      </Section>
    </>
  )
}