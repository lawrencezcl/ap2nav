import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Resource, ResourceType } from '@prisma/client'
import ResourceCard from '../resources/ResourceCard'

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>
  }
})

const mockResource = {
  id: '1',
  title: 'Test Resource',
  slug: 'test-resource',
  type: ResourceType.DOCUMENT,
  desc: 'This is a test resource description',
  clickCount: 100,
  isOfficial: false,
  isObsolete: false,
  categoryId: '1',
  category: {
    name: 'Test Category',
    slug: 'test-category',
  },
  _count: {
    favorites: 25,
  },
} as Resource & {
  category: { name: string; slug: string }
  _count: { favorites: number }
}

describe('ResourceCard', () => {
  it('renders resource information correctly', () => {
    render(<ResourceCard resource={mockResource} />)

    expect(screen.getByText('Test Resource')).toBeInTheDocument()
    expect(screen.getByText('This is a test resource description')).toBeInTheDocument()
    expect(screen.getByText('Test Category')).toBeInTheDocument()
    expect(screen.getByText('25')).toBeInTheDocument() // favorites count
    expect(screen.getByText('100')).toBeInTheDocument() // click count
  })

  it('displays correct type badge', () => {
    render(<ResourceCard resource={mockResource} />)

    const typeBadge = screen.getByText('文档')
    expect(typeBadge).toBeInTheDocument()
    expect(typeBadge).toHaveClass('bg-blue-100', 'text-blue-800')
  })

  it('shows official badge for official resources', () => {
    const officialResource = { ...mockResource, isOfficial: true }
    render(<ResourceCard resource={officialResource} />)

    expect(screen.getByText('官方')).toBeInTheDocument()
    expect(screen.getByText('官方')).toHaveClass('bg-red-100', 'text-red-800')
  })

  it('handles favorite toggle', async () => {
    const mockOnFavoriteToggle = jest.fn()
    const user = userEvent.setup()

    render(
      <ResourceCard
        resource={mockResource}
        isFavorited={false}
        onFavoriteToggle={mockOnFavoriteToggle}
      />
    )

    const favoriteButton = screen.getByRole('button')
    await user.click(favoriteButton)

    expect(mockOnFavoriteToggle).toHaveBeenCalledTimes(1)
  })

  it('shows AP2 version when available', () => {
    const resourceWithVersion = {
      ...mockResource,
      ap2Version: 'V1.2',
    }
    render(<ResourceCard resource={resourceWithVersion} />)

    expect(screen.getByText('AP2 V1.2')).toBeInTheDocument()
  })

  it('links to resource detail page', () => {
    render(<ResourceCard resource={mockResource} />)

    const link = screen.getByRole('link', { name: /test resource/i })
    expect(link).toHaveAttribute('href', '/resources/test-resource')
  })

  it('shows external resource link when URL is provided', () => {
    const resourceWithUrl = {
      ...mockResource,
      url: 'https://example.com',
    }
    render(<ResourceCard resource={resourceWithUrl} />)

    const externalLink = screen.getByRole('link', { name: /访问资源/i })
    expect(externalLink).toHaveAttribute('href', 'https://example.com')
    expect(externalLink).toHaveAttribute('target', '_blank')
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer')
  })
})