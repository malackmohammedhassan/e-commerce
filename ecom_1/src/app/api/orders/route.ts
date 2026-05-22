import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { sessionId, email, firstName, lastName, address, city, postalCode, country, items, total } = body

    if (!sessionId || !email || !items?.length) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const order = await prisma.order.create({
      data: {
        sessionId,
        email,
        firstName: firstName || '',
        lastName: lastName || '',
        address: address || '',
        city: city || '',
        postalCode: postalCode || '',
        country: country || 'US',
        total,
        items: JSON.stringify(items),
        status: 'pending',
      },
    })

    return NextResponse.json({
      id: order.id,
      status: order.status,
      total: order.total,
      createdAt: order.createdAt,
    })
  } catch (error) {
    console.error('Failed to create order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('sessionId')

    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId is required' },
        { status: 400 }
      )
    }

    const orders = await prisma.order.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'desc' },
    })

    const parsed = orders.map((order) => ({
      ...order,
      items: JSON.parse(order.items),
    }))

    return NextResponse.json(parsed)
  } catch (error) {
    console.error('Failed to fetch orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
