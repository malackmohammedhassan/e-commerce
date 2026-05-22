'use client'

import { useState } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Label } from '@/components/ui'

interface FilterSection {
  id: string
  name: string
  options: { value: string; label: string; count?: number }[]
}

interface FilterSidebarProps {
  isOpen: boolean
  onClose: () => void
  filters: FilterSection[]
  selectedFilters: Record<string, string[]>
  onFilterChange: (sectionId: string, value: string) => void
  onClearAll: () => void
}

export function FilterSidebar({
  isOpen,
  onClose,
  filters,
  selectedFilters,
  onFilterChange,
  onClearAll,
}: FilterSidebarProps) {
  const [openSections, setOpenSections] = useState<string[]>(filters.map((f) => f.id))

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  const hasActiveFilters = Object.values(selectedFilters).some((arr) => arr.length > 0)

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 lg:hidden',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={cn(
          'fixed left-0 top-0 h-full w-full max-w-sm bg-white z-50 transform transition-transform duration-500 ease-out-expo lg:relative lg:transform-none lg:w-64 lg:bg-transparent lg:block',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="h-full flex flex-col lg:h-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border lg:hidden">
            <h2 className="font-heading text-xl">Filters</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center hover:bg-border"
            >
              <X size={20} />
            </button>
          </div>

          {/* Clear All */}
          {hasActiveFilters && (
            <div className="p-4 lg:p-0 lg:mb-6">
              <button
                onClick={onClearAll}
                className="text-sm text-primary hover:underline"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Filters */}
          <div className="flex-1 overflow-y-auto p-6 lg:p-0 space-y-6">
            {filters.map((section) => (
              <div key={section.id} className="border-b border-border pb-6 lg:border-0 lg:pb-0">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex items-center justify-between w-full"
                >
                  <Label>{section.name}</Label>
                  <ChevronDown
                    size={16}
                    className={cn(
                      'transition-transform duration-300',
                      openSections.includes(section.id) && 'rotate-180'
                    )}
                  />
                </button>

                <div
                  className={cn(
                    'mt-4 space-y-3 overflow-hidden transition-all duration-300',
                    openSections.includes(section.id)
                      ? 'max-h-96 opacity-100'
                      : 'max-h-0 opacity-0'
                  )}
                >
                  {section.options.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedFilters[section.id]?.includes(option.value)}
                        onChange={() => onFilterChange(section.id, option.value)}
                        className="w-4 h-4 border border-border rounded-sm checked:bg-text checked:border-text accent-text"
                      />
                      <span className="text-sm group-hover:text-primary transition-colors">
                        {option.label}
                      </span>
                      {option.count !== undefined && (
                        <span className="text-xs text-text-secondary">
                          ({option.count})
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Apply Button (Mobile) */}
          <div className="p-6 border-t border-border lg:hidden">
            <button
              onClick={onClose}
              className="w-full py-4 bg-text text-white uppercase text-sm tracking-widest hover:bg-primary transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  )
}