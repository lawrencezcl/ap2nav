import { createMocks } from 'node-mocks-http'
import { GET, POST } from '../resources/route'
import { prisma } from '@/lib/prisma'

// Mock Prisma client
jest.mock('@/lib/prisma')
const mockPrisma = prisma as jest.Mocked<typeof prisma>

describe('/api/resources', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('GET /api/resources', () => {
    it('should return resources with pagination', async () => {
      const mockResources = [
        {
          id: '1',
          title: 'Test Resource',
          type: 'DOCUMENT',
          desc: 'Test description',
          clickCount: 10,
          isOfficial: false,
          isObsolete: false,
          category: { name: 'Test Category', slug: 'test-category' },
          toolReviews: [],
          _count: { favorites: 5 },
        },
      ]

      mockPrisma.resource.findMany.mockResolvedValue(mockResources as any)
      mockPrisma.resource.count.mockResolvedValue(1)

      const { req } = createMocks({ method: 'GET', url: '/api/resources?page=1&size=10' })
      const response = await GET(req)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.data.resources).toEqual(mockResources)
      expect(data.data.pagination).toEqual({
        page: 1,
        size: 10,
        total: 1,
        pages: 1,
      })
    })

    it('should handle search parameters', async () => {
      mockPrisma.resource.findMany.mockResolvedValue([])
      mockPrisma.resource.count.mockResolvedValue(0)

      const { req } = createMocks({
        method: 'GET',
        url: '/api/resources?keyword=test&type=TOOL&category=development',
      })
      const response = await GET(req)

      expect(mockPrisma.resource.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            AND: [
              {
                OR: [
                  { title: { contains: 'test', mode: 'insensitive' } },
                  { desc: { contains: 'test', mode: 'insensitive' } },
                ],
              },
              { type: 'TOOL' },
              { category: { slug: 'development' } },
              { isObsolete: false },
            ],
          },
        })
      )
    })

    it('should handle errors', async () => {
      mockPrisma.resource.findMany.mockRejectedValue(new Error('Database error'))

      const { req } = createMocks({ method: 'GET' })
      const response = await GET(req)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.success).toBe(false)
      expect(data.msg).toBe('Internal server error')
    })
  })

  describe('POST /api/resources', () => {
    it('should create a new resource', async () => {
      const newResource = {
        title: 'New Resource',
        type: 'TOOL',
        categoryId: '1',
        desc: 'New resource description',
        url: 'https://example.com',
      }

      const createdResource = {
        id: '2',
        slug: 'new-resource',
        ...newResource,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      mockPrisma.resource.create.mockResolvedValue(createdResource as any)

      const { req } = createMocks({
        method: 'POST',
        body: newResource,
      })

      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.data).toEqual(createdResource)
    })

    it('should validate required fields', async () => {
      const incompleteResource = {
        title: 'Incomplete Resource',
      }

      const { req } = createMocks({
        method: 'POST',
        body: incompleteResource,
      })

      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
      expect(data.msg).toBe('Missing required fields')
    })

    it('should generate slug from title', async () => {
      const resourceWithTitle = {
        title: 'Resource With Special Characters!@#',
        type: 'DOCUMENT',
        categoryId: '1',
        desc: 'Description',
      }

      mockPrisma.resource.create.mockResolvedValue({
        id: '3',
        slug: 'resource-with-special-characters',
        ...resourceWithTitle,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as any)

      const { req } = createMocks({
        method: 'POST',
        body: resourceWithTitle,
      })

      await POST(req)

      expect(mockPrisma.resource.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            slug: 'resource-with-special-characters',
          }),
        })
      )
    })

    it('should handle creation errors', async () => {
      const validResource = {
        title: 'Valid Resource',
        type: 'DOCUMENT',
        categoryId: '1',
        desc: 'Valid description',
      }

      mockPrisma.resource.create.mockRejectedValue(new Error('Creation failed'))

      const { req } = createMocks({
        method: 'POST',
        body: validResource,
      })

      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.success).toBe(false)
      expect(data.msg).toBe('Internal server error')
    })
  })
})