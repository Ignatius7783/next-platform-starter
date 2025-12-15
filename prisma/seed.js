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
            workout: {
                monday: [{ exercise: 'Squat', sets: 3, reps: 10 }],
                wednesday: [{ exercise: 'Bench Press', sets: 3, reps: 10 }],
                friday: [{ exercise: 'Deadlift', sets: 3, reps: 5 }]
            },
            diet: {
                targetCalories: 2500,
                macros: { protein: 200, carbs: 300, fats: 80 }
            }
        }
      }
    },
  })
  console.log({ user })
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
