import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, msg: 'Unauthorized' },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { success: false, msg: 'User not found' },
        { status: 404 }
      )
    }

    const { id } = params
    const resourceId = id

    const existingFavorite = await prisma.favorite.findUnique({
      where: {
        userId_resourceId: {
          userId: user.id,
          resourceId,
        },
      },
    })

    if (existingFavorite) {
      // Remove from favorites
      await prisma.favorite.delete({
        where: { id: existingFavorite.id },
      })
      return NextResponse.json({
        success: true,
        data: { favorited: false },
      })
    } else {
      // Add to favorites
      await prisma.favorite.create({
        data: {
          userId: user.id,
          resourceId,
        },
      })
      return NextResponse.json({
        success: true,
        data: { favorited: true },
      })
    }
  } catch (error) {
    console.error('Favorite toggle error:', error)
    return NextResponse.json(
      { success: false, msg: 'Internal server error' },
      { status: 500 }
    )
  }
}