export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  compareAtPrice: number | null
  images: string[]
  category: string
  tags: string[]
  featured: boolean
  status: 'active' | 'draft' | 'archived'
  inventory: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image: string
  featured: boolean
  order: number
}

export interface Collection {
  id: string
  name: string
  slug: string
  description: string
  image: string
  featured: boolean
}

export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image: string
}

export interface Order {
  id: string
  sessionId: string
  email: string
  firstName: string
  lastName: string
  address: string
  city: string
  postalCode: string
  country: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total: number
  items: CartItem[]
  createdAt: Date
}