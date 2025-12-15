import { NextResponse } from 'next/server'

import prisma from 'lib/prisma'
import { requireUserId } from 'lib/session'

export async function GET() {
  try {
    const userId = requireUserId()

    const planRow = await prisma.plan.findFirst({
      where: { userId, isActive: true },
      orderBy: { updatedAt: 'desc' }
    })

    if (!planRow) {
      return NextResponse.json({ plan: null }, { status: 404 })
    }

    return NextResponse.json(
      {
        plan: {
          id: planRow.id,
          userId: planRow.userId,
          weekStart: planRow.weekStart.toISOString(),
          generatedAt: planRow.generatedAt?.toISOString?.() ?? null,
          targetCalories: planRow.targetCalories,
          macroTargets: planRow.macroTargets,
          workout: planRow.workout,
          diet: planRow.diet
        }
      },
      { status: 200 }
    )
  } catch (err) {
    const status = typeof err?.status === 'number' ? err.status : 401
    return NextResponse.json({ error: err?.message ?? 'Unauthorized' }, { status })
  }
}
