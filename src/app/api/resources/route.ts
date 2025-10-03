import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ResourceType } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const keyword = searchParams.get('keyword') || ''
    const type = searchParams.get('type') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const size = parseInt(searchParams.get('size') || '10')
    const category = searchParams.get('category') || ''

    const skip = (page - 1) * size

    const where: any = {
      AND: [
        keyword ? {
          OR: [
            { title: { contains: keyword } },
            { desc: { contains: keyword } },
          ],
        } : {},
        type ? { type: type as ResourceType } : {},
        category ? { category: { slug: category } } : {},
        { isObsolete: false },
      ].filter(Boolean),
    }

    const [resources, total] = await Promise.all([
      prisma.resource.findMany({
        where,
        include: {
          category: true,
          toolReviews: true,
          _count: {
            select: {
              favorites: true,
            },
          },
        },
        orderBy: [
          { isOfficial: 'desc' },
          { clickCount: 'desc' },
          { updatedAt: 'desc' },
        ],
        skip,
        take: size,
      }),
      prisma.resource.count({ where }),
    ])

    return NextResponse.json({
      success: true,
      data: {
        resources,
        pagination: {
          page,
          size,
          total,
          pages: Math.ceil(total / size),
        },
      },
    })
  } catch (error) {
    console.error('Resource search error:', error)
    return NextResponse.json(
      { success: false, msg: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, type, categoryId, desc, content, url, ap2Version, platform } = body

    if (!title || !type || !categoryId || !desc) {
      return NextResponse.json(
        { success: false, msg: 'Missing required fields' },
        { status: 400 }
      )
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    const resource = await prisma.resource.create({
      data: {
        title,
        slug,
        type: type as ResourceType,
        categoryId,
        desc,
        content,
        url,
        ap2Version,
        platform,
      },
    })

    return NextResponse.json({
      success: true,
      data: resource,
    })
  } catch (error) {
    console.error('Resource creation error:', error)
    return NextResponse.json(
      { success: false, msg: 'Internal server error' },
      { status: 500 }
    )
  }
}