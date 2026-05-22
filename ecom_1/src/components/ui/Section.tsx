import { cn } from '@/lib/cn'

interface SectionProps {
  children: React.ReactNode
  className?: string
  spacing?: 'default' | 'large' | 'small'
}

export function Section({ children, className, spacing = 'default' }: SectionProps) {
  return (
    <section
      className={cn(
        'w-full',
        spacing === 'default' && 'py-16 md:py-24 lg:py-32',
        spacing === 'large' && 'py-24 md:py-32 lg:py-40',
        spacing === 'small' && 'py-12 md:py-16',
        className
      )}
    >
      {children}
    </section>
  )
}