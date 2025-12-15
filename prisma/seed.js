const { PrismaClient } = require('@prisma/client')
const { Pool } = require('pg')
const { PrismaPg } = require('@prisma/adapter-pg')

const connectionString = process.env.DATABASE_URL
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      password: 'hashedpassword123',
      profile: {
        create: {
          age: 30,
          height: 180,
          weight: 75,
          gender: 'Male',
          unitSystem: 'METRIC',
          goal: 'GAIN_MUSCLE',
          frequency: 4
        }
      },
      plans: {
        create: {
          weekStart: new Date(),
          generatedAt: new Date(),
          targetCalories: 2500,
          macroTargets: {
            calories: 2500,
            proteinG: 160,
            carbsG: 320,
            fatG: 75,
            bmr: 1700,
            tdee: 2300,
            activityMultiplier: 1.55,
            phase: 'bulk'
          },
          workout: { days: [] },
          diet: { days: [] }
        }
      }
    }
  })

  console.log({ userId: user.id })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
