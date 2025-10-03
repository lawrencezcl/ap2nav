import { PrismaClient, ResourceType } from '@prisma/client'

const resources = [
  // Documents
  {
    title: 'AP2协议官方文档',
    slug: 'ap2-protocol-official-docs',
    type: ResourceType.DOCUMENT,
    subtype: 'official',
    desc: 'AP2协议的完整官方文档，包含协议规范、技术实现细节和最佳实践。',
    content: '# AP2协议官方文档\n\n## 概述\n\nAP2 (Agent Payments Protocol) 是一个去中心化的支付协议...',
    url: 'https://docs.ap2.org',
    ap2Version: 'V1.0,V1.1,V1.2',
    platform: 'Web',
    categoryId: '',
    isOfficial: true,
  },
  {
    title: 'AP2支付集成指南',
    slug: 'ap2-payment-integration-guide',
    type: ResourceType.DOCUMENT,
    subtype: 'guide',
    desc: '详细的AP2支付集成指南，包含代码示例和最佳实践。',
    content: '# AP2支付集成指南\n\n## 快速开始\n\n### 1. 环境准备\n\n确保您的开发环境满足以下要求...',
    url: 'https://docs.ap2.org/guides/payment',
    ap2Version: 'V1.2',
    platform: 'Web,Python,Java',
    categoryId: '',
    isOfficial: true,
  },

  // Tools
  {
    title: 'AP2 JavaScript SDK',
    slug: 'ap2-javascript-sdk',
    type: ResourceType.TOOL,
    subtype: 'sdk',
    desc: '官方JavaScript SDK，支持浏览器和Node.js环境，简化AP2协议集成。',
    content: '# AP2 JavaScript SDK\n\n## 安装\n\n```bash\nnpm install @ap2/sdk\n```',
    url: 'https://github.com/ap2/javascript-sdk',
    ap2Version: 'V1.2',
    platform: 'Web,Node.js',
    categoryId: '',
    isOfficial: true,
  },
  {
    title: 'AP2 Python SDK',
    slug: 'ap2-python-sdk',
    type: ResourceType.TOOL,
    subtype: 'sdk',
    desc: '官方Python SDK，支持AP2协议的完整功能，适合后端服务集成。',
    content: '# AP2 Python SDK\n\n## 安装\n\n```bash\npip install ap2-sdk\n```',
    url: 'https://github.com/ap2/python-sdk',
    ap2Version: 'V1.2',
    platform: 'Python',
    categoryId: '',
    isOfficial: true,
  },
  {
    title: 'AP2 Wallet',
    slug: 'ap2-wallet',
    type: ResourceType.TOOL,
    subtype: 'wallet',
    desc: '官方AP2钱包应用，支持多链资产管理、智能合约交互和DApp浏览。',
    content: '# AP2 Wallet\n\n## 功能特性\n\n- 多链资产管理\n- 智能合约交互\n- DApp浏览器',
    url: 'https://wallet.ap2.org',
    ap2Version: 'V1.2',
    platform: 'Web,iOS,Android',
    categoryId: '',
    isOfficial: true,
  },

  // Cases
  {
    title: '跨境电商支付解决方案',
    slug: 'cross-border-ecommerce-payment',
    type: ResourceType.CASE,
    subtype: 'ecommerce',
    desc: '某知名跨境电商平台采用AP2协议，实现低成本的跨境支付解决方案。',
    content: '# 跨境电商支付解决方案\n\n## 背景介绍\n\n某跨境电商平台面临传统跨境支付成本高、到账慢的问题...',
    ap2Version: 'V1.1',
    platform: 'Web',
    categoryId: '',
    isOfficial: false,
  },
  {
    title: 'DeFi流动性聚合器案例',
    slug: 'defi-liquidity-aggregator',
    type: ResourceType.CASE,
    subtype: 'defi',
    desc: 'DeFi协议使用AP2协议构建流动性聚合器，提升资金利用率。',
    content: '# DeFi流动性聚合器案例\n\n## 项目概述\n\n本项目旨在通过AP2协议构建一个高效的流动性聚合器...',
    ap2Version: 'V1.2',
    platform: 'Web',
    categoryId: '',
    isOfficial: false,
  },

  // Compliance
  {
    title: 'AP2合规指南',
    slug: 'ap2-compliance-guide',
    type: ResourceType.COMPLIANCE,
    subtype: 'guide',
    desc: 'AP2协议的合规使用指南，包含各地区的法规要求和最佳实践。',
    content: '# AP2合规指南\n\n## 概述\n\n本文档提供了AP2协议在不同地区的合规使用指导...',
    url: 'https://docs.ap2.org/compliance',
    ap2Version: 'V1.0,V1.1,V1.2',
    platform: 'Web',
    categoryId: '',
    isOfficial: true,
  },
  {
    title: '支付合规自查清单',
    slug: 'payment-compliance-checklist',
    type: ResourceType.COMPLIANCE,
    subtype: 'checklist',
    desc: '完整的支付业务合规自查清单，帮助企业确保符合相关法规要求。',
    content: '# 支付合规自查清单\n\n## 基础要求\n\n- [ ] 获得必要的支付牌照\n- [ ] 实施KYC/AML流程\n- [ ] 建立风险管理制度',
    ap2Version: 'V1.2',
    platform: 'Web',
    categoryId: '',
    isOfficial: false,
  },
]

export async function seedResources(prisma: PrismaClient) {
  console.log('🌱 Seeding resources...')

  // Get category mappings
  const categories = await prisma.category.findMany()
  const categoryMap = new Map(categories.map(cat => [cat.name, cat.id]))

  // Map category names to IDs
  const resourceData = resources.map(resource => {
    let categoryId = ''

    switch (resource.type) {
      case ResourceType.DOCUMENT:
        categoryId = resource.subtype === 'official'
          ? categoryMap.get('官方文档') || ''
          : categoryMap.get('技术解析') || ''
        break
      case ResourceType.TOOL:
        if (resource.subtype === 'sdk') {
          categoryId = categoryMap.get('SDK') || ''
        } else if (resource.subtype === 'wallet') {
          categoryId = categoryMap.get('钱包') || ''
        }
        break
      case ResourceType.CASE:
        if (resource.subtype === 'ecommerce') {
          categoryId = categoryMap.get('跨境电商') || ''
        } else if (resource.subtype === 'defi') {
          categoryId = categoryMap.get('金融科技') || ''
        }
        break
      case ResourceType.COMPLIANCE:
        categoryId = resource.subtype === 'guide'
          ? categoryMap.get('合规方案') || ''
          : categoryMap.get('自查清单') || ''
        break
    }

    return {
      ...resource,
      categoryId,
    }
  })

  for (const resource of resourceData) {
    await prisma.resource.upsert({
      where: { slug: resource.slug },
      update: {
        title: resource.title,
        type: resource.type,
        subtype: resource.subtype,
        desc: resource.desc,
        content: resource.content,
        url: resource.url,
        ap2Version: resource.ap2Version,
        platform: resource.platform,
        categoryId: resource.categoryId,
        isOfficial: resource.isOfficial,
      },
      create: resource,
    })
  }

  console.log('✅ Resources seeded successfully')
}