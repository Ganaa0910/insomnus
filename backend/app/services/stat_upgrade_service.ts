import prisma from '#services/prisma'
import { calculateUserBonuses } from './stat_bonus_service.js'
import { STAT_CONFIG } from '../constants/stat_config.js'
import { InsufficientGoldException } from '#exceptions/insufficient_gold_exception'

export default {
  async upgradeStat(userId: string, statId: string): Promise<any> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    if (!user) {
      const error = new Error('User not found')
      error.name = 'UserNotFound'
      throw error
    }

    const stat = await prisma.stat.findUnique({
      where: { id: statId },
    })

    if (!stat) {
      const error = new Error('Stat not found')
      error.name = 'StatNotFound'
      throw error
    }

    let statOnUser = await prisma.statOnUser.findUnique({
      where: {
        userId_statId: {
          userId,
          statId,
        },
      },
      include: { stat: true },
    })

    if (!statOnUser) {
      statOnUser = await prisma.statOnUser.create({
        data: {
          userId,
          statId,
          level: 1,
        },
        include: { stat: true },
      })
    }

    const currentLevel = statOnUser.level
    const config = STAT_CONFIG[stat.name as keyof typeof STAT_CONFIG]
    if (!config) {
      throw new Error(`Missing STAT_CONFIG entry for stat: ${stat.name}`)
    }
    const upgradeCost = Math.round(config.baseCost * Math.pow(config.multiplier, currentLevel - 1))

    if (user.gold < upgradeCost) {
      throw new InsufficientGoldException(
        user.gold,
        upgradeCost,
        `${statOnUser.level}/${statOnUser.stat.maxLevel ?? 15}`
      )
    }
    const result = await prisma.$transaction(async (tx) => {
      const updatedStat = await tx.statOnUser.update({
        where: {
          userId_statId: { userId, statId },
        },
        data: {
          level: { increment: 1 },
        },
      })

      const updatedUser = await tx.user.update({
        where: { id: userId },
        data: {
          gold: { decrement: upgradeCost },
        },
      })

      const config = STAT_CONFIG[stat.name as keyof typeof STAT_CONFIG]

      if (!config) {
        throw new Error(`Missing STAT_CONFIG entry for stat: ${stat.name}`)
      }

      const maxLevel = config.maxLevel

      if (statOnUser.level >= maxLevel) {
        throw new Error(`Stat is already maxed at level ${maxLevel}`)
      }

      return {
        statId,
        level: updatedStat.level,
        maxLevel,
        progress: `${updatedStat.level}/${maxLevel}`,
        isMaxed: updatedStat.level >= maxLevel,
        upgradeCost:
          updatedStat.level >= maxLevel
            ? null
            : Math.round(config.baseCost * Math.pow(config.multiplier, updatedStat.level - 1)),
        nextLevel: updatedStat.level >= maxLevel ? null : updatedStat.level + 1,
        remainingGold: updatedUser.gold,
      }
    })

    const bonuses = await calculateUserBonuses(userId)

    return {
      ...result,
      bonuses,
    }
  },
}
