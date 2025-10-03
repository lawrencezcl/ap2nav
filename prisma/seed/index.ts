import { PrismaClient } from '@prisma/client'
import { seedCategories } from './categories'
import { seedResources } from './resources'

const prisma = new PrismaClient()

async function main() {
  console.log('🚀 Start seeding...')

  await seedCategories(prisma)
  await seedResources(prisma)

  console.log('✅ Seeding finished successfully')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })