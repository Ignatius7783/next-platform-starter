import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const prismaClientSingleton = () => {
  const connectionString = process.env.DATABASE_URL
  const pool = new Pool({ connectionString })
  const adapter = new PrismaPg(pool)
  return new PrismaClient({ adapter })
}

const globalForPrisma = globalThis

const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

/**
 * @typedef {Object} WorkoutDay
 * @property {string} exercise
 * @property {number} sets
 * @property {number} reps
 */

/**
 * @typedef {Object.<string, WorkoutDay[]>} WorkoutPlan
 */

/**
 * @typedef {Object} DietMacros
 * @property {number} protein
 * @property {number} carbs
 * @property {number} fats
 */

/**
 * @typedef {Object} DietPlan
 * @property {number} targetCalories
 * @property {DietMacros} macros
 */
