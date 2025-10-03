import { User, Resource, Category, EcoNews, Demand, Role, ResourceType, EcoNewsType } from '@prisma/client'

export type {
  User,
  Resource,
  Category,
  EcoNews,
  Demand,
  Role,
  ResourceType,
  EcoNewsType,
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  msg: string
}

export interface ResourceWithDetails extends Resource {
  category: Category
  toolReviews: ToolReview[]
  relatedResourcesRelated: RelatedResource[]
  _count: {
    favorites: number
  }
}

export interface ToolReview {
  id: string
  resourceId: string
  security: number
  usability: number
  compatibility: number
  usageScenario: string
  createdAt: Date
}

export interface RelatedResource {
  id: string
  resourceId: string
  relatedId: string
  resource: Resource
  relatedResource: Resource
}

export interface ResourceSearchParams {
  keyword?: string
  type?: ResourceType
  category?: string
  page?: number
  size?: number
}

export interface PaginatedResponse<T> {
  items: T[]
  pagination: {
    page: number
    size: number
    total: number
    pages: number
  }
}