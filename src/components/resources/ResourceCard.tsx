'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Resource } from '@prisma/client'
import { HeartIcon, EyeIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid, StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import { cn } from '@/lib/utils'

interface ResourceCardProps {
  resource: Resource & {
    category: { name: string; slug: string }
    _count: { favorites: number }
    toolReviews?: Array<{
      security: number
      usability: number
      compatibility: number
    }>
  }
  isFavorited?: boolean
  onFavoriteToggle?: () => void
}

const ResourceCard = ({ resource, isFavorited = false, onFavoriteToggle }: ResourceCardProps) => {
  const [favorited, setFavorited] = useState(isFavorited)
  const [loading, setLoading] = useState(false)

  const typeColors = {
    DOCUMENT: 'bg-blue-100 text-blue-800',
    TOOL: 'bg-green-100 text-green-800',
    CASE: 'bg-purple-100 text-purple-800',
    COMPLIANCE: 'bg-orange-100 text-orange-800',
  }

  const typeLabels = {
    DOCUMENT: '文档',
    TOOL: '工具',
    CASE: '案例',
    COMPLIANCE: '合规',
  }

  const handleFavoriteToggle = async () => {
    if (loading) return

    setLoading(true)
    try {
      setFavorited(!favorited)
      onFavoriteToggle?.()
    } catch (error) {
      console.error('Favorite toggle error:', error)
      setFavorited(favorited) // Revert on error
    } finally {
      setLoading(false)
    }
  }

  const averageRating = resource.toolReviews && resource.toolReviews.length > 0
    ? resource.toolReviews.reduce((acc, review) => {
        const avg = (review.security + review.usability + review.compatibility) / 3
        return acc + avg
      }, 0) / resource.toolReviews.length
    : 0

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn(
              'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
              typeColors[resource.type]
            )}>
              {typeLabels[resource.type]}
            </span>
            {resource.isOfficial && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                官方
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            <Link
              href={`/resources/${resource.slug}`}
              className="hover:text-primary-600 transition-colors"
            >
              {resource.title}
            </Link>
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            {resource.category.name}
          </p>
        </div>

        <button
          onClick={handleFavoriteToggle}
          disabled={loading}
          className="ml-4 p-2 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
        >
          {favorited ? (
            <HeartIconSolid className="w-5 h-5 text-red-500" />
          ) : (
            <HeartIcon className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Description */}
      <p className="text-gray-700 text-sm mb-4 line-clamp-2">
        {resource.desc}
      </p>

      {/* Metadata */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center space-x-4">
          {resource.type === 'TOOL' && averageRating > 0 && (
            <div className="flex items-center">
              <StarIconSolid className="w-4 h-4 text-yellow-400 mr-1" />
              <span>{averageRating.toFixed(1)}</span>
            </div>
          )}
          <div className="flex items-center">
            <HeartIcon className="w-4 h-4 mr-1" />
            <span>{resource._count.favorites}</span>
          </div>
          <div className="flex items-center">
            <EyeIcon className="w-4 h-4 mr-1" />
            <span>{resource.clickCount}</span>
          </div>
        </div>

        {resource.ap2Version && (
          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
            AP2 {resource.ap2Version}
          </span>
        )}
      </div>

      {/* Footer */}
      {resource.url && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            访问资源 →
          </a>
        </div>
      )}
    </div>
  )
}

export default ResourceCard