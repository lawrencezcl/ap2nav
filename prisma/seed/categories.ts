import { PrismaClient } from '@prisma/client'

const categories = [
  // Documents
  { name: '官方文档', slug: 'official-docs', parentId: null },
  { name: 'API文档', slug: 'api-docs', parentId: null },
  { name: '技术解析', slug: 'technical-guides', parentId: null },

  // Tools
  { name: 'SDK', slug: 'sdk', parentId: null },
  { name: '钱包', slug: 'wallets', parentId: null },
  { name: '支付轨道', slug: 'payment-rails', parentId: null },
  { name: '测试工具', slug: 'testing-tools', parentId: null },

  // Cases
  { name: '跨境电商', slug: 'cross-border-ecommerce', parentId: null },
  { name: '金融科技', slug: 'fintech', parentId: null },
  { name: '医疗健康', slug: 'healthcare', parentId: null },
  { name: '游戏娱乐', slug: 'gaming', parentId: null },

  // Compliance
  { name: '政策法规', slug: 'regulations', parentId: null },
  { name: '合规方案', slug: 'compliance-solutions', parentId: null },
  { name: '自查清单', slug: 'checklists', parentId: null },
]

export async function seedCategories(prisma: PrismaClient) {
  console.log('🌱 Seeding categories...')

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    })
  }

  console.log('✅ Categories seeded successfully')
}