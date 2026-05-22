import { cn } from '@/lib/cn'

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

interface TypographyProps {
  children: React.ReactNode
  className?: string
  as?: HeadingTag
}

export function Heading1({ children, className, as = 'h1' }: TypographyProps) {
  const Tag = as
  return (
    <Tag
      className={cn(
        'font-heading text-5xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-[0.9] uppercase',
        className
      )}
    >
      {children}
    </Tag>
  )
}

export function Heading2({ children, className, as = 'h2' }: TypographyProps) {
  const Tag = as
  return (
    <Tag
      className={cn(
        'font-heading text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[0.95] uppercase',
        className
      )}
    >
      {children}
    </Tag>
  )
}

export function Heading3({ children, className, as = 'h3' }: TypographyProps) {
  const Tag = as
  return (
    <Tag
      className={cn(
        'font-heading text-3xl md:text-4xl tracking-tight leading-[1] uppercase',
        className
      )}
    >
      {children}
    </Tag>
  )
}

export function Heading4({ children, className, as = 'h4' }: TypographyProps) {
  const Tag = as
  return (
    <Tag
      className={cn(
        'font-heading text-2xl md:text-3xl tracking-tight leading-[1.1] uppercase',
        className
      )}
    >
      {children}
    </Tag>
  )
}

export function BodyText({ children, className }: TypographyProps) {
  return (
    <p className={cn('text-base md:text-lg font-light leading-relaxed text-text-secondary', className)}>
      {children}
    </p>
  )
}

export function Label({ children, className }: TypographyProps) {
  return (
    <span className={cn('text-xs md:text-sm tracking-widest uppercase font-medium', className)}>
      {children}
    </span>
  )
}