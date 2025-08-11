import prisma from '#services/prisma'
import { STAT_CONFIG } from '../constants/stat_config.js'

export async function calculateUserBonuses(userId: string) {
  const statLevels = await prisma.statOnUser.findMany({
    where: { userId },
    include: { stat: true },
  })

  const bonuses: Record<string, number> = {}

  for (const record of statLevels) {
    const { name } = record.stat
    const level = record.level
    const config = STAT_CONFIG[name as keyof typeof STAT_CONFIG]
    if (!config) continue

    const bonusValue = level > 0 ? config.base + config.perLevel * (level - 1) : 0
    bonuses[config.bonusKey] = bonusValue
  }

  return bonuses
}
