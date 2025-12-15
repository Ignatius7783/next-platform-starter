'use server'

import prisma from 'lib/prisma'
import { generatePlan } from 'lib/plan-engine'
import { requireUserId } from 'lib/session'

function serializePlanRow(planRow) {
  if (!planRow) return null

  return {
    id: planRow.id,
    userId: planRow.userId,
    weekStart: planRow.weekStart?.toISOString?.() ?? planRow.weekStart,
    generatedAt: planRow.generatedAt?.toISOString?.() ?? planRow.generatedAt,
    targetCalories: planRow.targetCalories,
    macroTargets: planRow.macroTargets,
    workout: planRow.workout,
    diet: planRow.diet,
    isActive: planRow.isActive,
    createdAt: planRow.createdAt?.toISOString?.() ?? planRow.createdAt,
    updatedAt: planRow.updatedAt?.toISOString?.() ?? planRow.updatedAt
  }
}

export async function generatePlanAction({ userId, selectedDays } = {}) {
  const effectiveUserId = requireUserId({ userId })

  const profile = await prisma.profile.findUnique({ where: { userId: effectiveUserId } })
  if (!profile) throw new Error('Profile not found')

  const plan = generatePlan(profile, { selectedDays })

  const saved = await prisma.$transaction(async (tx) => {
    const existingActive = await tx.plan.findFirst({
      where: { userId: effectiveUserId, isActive: true },
      orderBy: { updatedAt: 'desc' }
    })

    if (existingActive) {
      await tx.plan.updateMany({
        where: { userId: effectiveUserId, isActive: true, NOT: { id: existingActive.id } },
        data: { isActive: false }
      })

      return tx.plan.update({
        where: { id: existingActive.id },
        data: {
          weekStart: plan.weekStart,
          workout: plan.workout,
          diet: plan.diet,
          targetCalories: plan.macroTargets.calories,
          macroTargets: plan.macroTargets,
          generatedAt: plan.generatedAt,
          isActive: true
        }
      })
    }

    await tx.plan.updateMany({ where: { userId: effectiveUserId, isActive: true }, data: { isActive: false } })

    return tx.plan.create({
      data: {
        userId: effectiveUserId,
        weekStart: plan.weekStart,
        workout: plan.workout,
        diet: plan.diet,
        targetCalories: plan.macroTargets.calories,
        macroTargets: plan.macroTargets,
        generatedAt: plan.generatedAt,
        isActive: true
      }
    })
  })

  return serializePlanRow(saved)
}

export async function getActivePlanAction({ userId } = {}) {
  const effectiveUserId = requireUserId({ userId })

  const planRow = await prisma.plan.findFirst({
    where: { userId: effectiveUserId, isActive: true },
    orderBy: { updatedAt: 'desc' }
  })

  return serializePlanRow(planRow)
}
