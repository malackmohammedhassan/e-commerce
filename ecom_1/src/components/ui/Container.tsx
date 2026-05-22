import { cn } from '@/lib/cn'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  size?: 'default' | 'full' | 'narrow'
}

export function Container({ children, className, size = 'default' }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full',
        size === 'default' && 'px-4 md:px-8 lg:px-12 xl:px-16',
        size === 'full' && 'px-0',
        size === 'narrow' && 'px-4 md:px-8',
        className
      )}
    >
      {children}
    </div>
  )
}