'use client'

import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/cn'
import { Container, Heading1, BodyText } from '@/components/ui'

interface CategoryBannerProps {
  title: string
  description?: string
  image?: string
  breadcrumbs?: { label: string; href: string }[]
}

export function CategoryBanner({
  title,
  description,
  image,
  breadcrumbs,
}: CategoryBannerProps) {
  return (
    <div className="relative min-h-[40vh] flex items-center py-24">
      {/* Background Image */}
      {image && (
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      <Container>
        <div className={cn('relative z-10', image ? 'text-white' : '')}>
          {/* Breadcrumbs */}
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav className="mb-6">
              <ol className="flex items-center gap-2 text-sm">
                {breadcrumbs.map((crumb, index) => (
                  <li key={crumb.href} className="flex items-center gap-2">
                    {index > 0 && <span className="opacity-60">/</span>}
                    {index === breadcrumbs.length - 1 ? (
                      <span className="opacity-80">{crumb.label}</span>
                    ) : (
                      <Link
                        href={crumb.href}
                        className="opacity-60 hover:opacity-100 transition-opacity"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Title */}
          <Heading1>{title}</Heading1>

          {/* Description */}
          {description && (
            <BodyText className={cn('max-w-xl mt-4', image ? 'text-white/80' : '')}>
              {description}
            </BodyText>
          )}
        </div>
      </Container>
    </div>
  )
}