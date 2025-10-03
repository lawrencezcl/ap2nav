import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params

    const resource = await prisma.resource.findUnique({
      where: { slug },
      include: {
        category: true,
        toolReviews: true,
        relatedResourcesRelated: {
          include: {
            relatedResource: {
              include: {
                category: true,
              },
            },
          },
        },
        _count: {
          select: {
            favorites: true,
          },
        },
      },
    })

    if (!resource) {
      return NextResponse.json(
        { success: false, msg: 'Resource not found' },
        { status: 404 }
      )
    }

    // Increment click count
    await prisma.resource.update({
      where: { id: resource.id },
      data: { clickCount: { increment: 1 } },
    })

    return NextResponse.json({
      success: true,
      data: resource,
    })
  } catch (error) {
    console.error('Resource fetch error:', error)
    return NextResponse.json(
      { success: false, msg: 'Internal server error' },
      { status: 500 }
    )
  }
}