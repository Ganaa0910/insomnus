import prisma from '#services/prisma'
import { randomUUID } from 'crypto'
import { achievementCache } from '../utils/achievement_cache.js'
import achievement_progress_service from './achievement_progress_service.js'

export default {
  async start({ userId, mapId }: { userId: string; mapId: string }) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    })
    if (!user) {
      const error = new Error('User not found')
      error.name = 'UserNotFound'
      throw error
    }

    const map = await prisma.map.findUnique({
      where: { id: mapId },
    })
    if (!map) {
      const error = new Error('Map not found')
      error.name = 'MapNotFound'
      throw error
    }

    const existing = await prisma.session.findFirst({
      where: { userId, endedAt: null },
    })
    if (existing) {
      const error = new Error('An active session already exist')
      error.name = 'SessionStarted'
      throw error
    }

    const session = await prisma.session.create({
      data: {
        id: randomUUID(),
        userId,
        mapId: map.id,
      },
    })

    return session
  },

  async end({
    userId,
    causeOfDeath,
    enemiesKilled,
    experienceGained,
    goldEarned,
    maxLevel,
    survivalTime,
  }: {
    userId: string
    causeOfDeath: string
    enemiesKilled: number
    experienceGained?: number
    goldEarned: number
    maxLevel: number
    survivalTime: number
  }) {
    const session = await prisma.session.findFirst({
      where: { userId, endedAt: null },
      include: { map: true },
    })

    if (!session) {
      const error = new Error('No Active session found')
      error.name = 'SessionNotFound'
      throw error
    }

    const mapMultiplier = session.map.multiplier
    const baseScore = survivalTime * mapMultiplier
    const finalScore = Math.round(baseScore)

    const result = await prisma.$transaction(async (tx) => {
      const existingSummary = await tx.userSummary.findUnique({
        where: { userId },
      })
      let newAverageSurvival = survivalTime
      if (existingSummary) {
        const currentTotal = existingSummary.averageSurvival * existingSummary.totalRuns
        newAverageSurvival = Math.floor(
          (currentTotal + survivalTime) / (existingSummary.totalRuns + 1)
        )
      }

      const endedSession = await tx.session.update({
        where: { id: session.id },
        data: {
          endedAt: new Date(),
          deathReason: causeOfDeath,
          experienceGained,
          goldEarned,
          killPoints: enemiesKilled,
          maxSkillLevel: maxLevel,
          survivalTime,
          finalScore,
        },
        select: {
          id: true,
          userId: true,
          mapId: true,
          endedAt: true,
          consumablesUsed: true,
        },
      })

      const score = await tx.score.create({
        data: {
          userId,
          mapId: session.mapId,
          points: finalScore,
          survivalTime,
        },
      })

      await tx.user.update({
        where: { id: userId },
        data: {
          gold: { increment: goldEarned },
          xp: { increment: experienceGained ?? 0 },
        },
      })

      await tx.userSummary.upsert({
        where: { userId },
        update: {
          totalRuns: { increment: 1 },
          totalKillPoints: { increment: enemiesKilled },
          totalGoldEarned: { increment: goldEarned },
          maxSkillLevel: { set: maxLevel },
          longestSurvival: { set: Math.max(existingSummary?.longestSurvival ?? 0, survivalTime) },
          averageSurvival: { set: newAverageSurvival },
        },
        create: {
          userId,
          totalRuns: 1,
          totalKillPoints: enemiesKilled,
          totalGoldEarned: goldEarned,
          maxSkillLevel: maxLevel,
          longestSurvival: survivalTime,
          averageSurvival: survivalTime,
        },
      })

      return { endedSession, score }
    })

    // GET DETAILED SESSION DATA FOR ACHIEVEMENT TRACKING
    const detailedSessionData = await this.getSessionDetails(result.endedSession.id)

    // PROCESS ACHIEVEMENTS WITH DETAILED DATA
    const achievementProgress = await this.processAchievements(userId, detailedSessionData)

    return {
      session: result.endedSession,
      score: result.score,
      scoreBreakdown: {
        baseScore,
        finalScore,
      },
      experienceGained,
      mobKills: detailedSessionData.mobKills,
      skillUsage: detailedSessionData.skillUsage,
      consumablesUsed: detailedSessionData.consumablesUsed,
      achievementProgress,
    }
  },

  async getSessionDetails(sessionId: string) {
    // Get mob kills with mob details
    const mobKillsData = await prisma.mobKillOnSession.findMany({
      where: { sessionId },
      include: {
        mob: {
          select: { type: true, isBoss: true },
        },
      },
    })

    // Get skill usage with skill details
    const skillUsageData = await prisma.skillOnSession.findMany({
      where: { sessionId },
      include: {
        skill: {
          select: { type: true },
        },
      },
    })

    // Get consumables used
    const sessionData = await prisma.session.findUnique({
      where: { id: sessionId },
      select: { consumablesUsed: true },
    })

    // Calculate mob kills breakdown
    const mobKills = {
      total: 0,
      melee: 0,
      ranged: 0,
      tank: 0,
      mage: 0,
      boss: 0,
    }

    mobKillsData.forEach((kill) => {
      const count = kill.count
      mobKills.total += count

      // Count by type
      switch (kill.mob.type) {
        case 'MELEE':
          mobKills.melee += count
          break
        case 'RANGED':
          mobKills.ranged += count
          break
        case 'TANK':
          mobKills.tank += count
          break
        case 'MAGE':
          mobKills.mage += count
          break
      }

      // Count boss kills separately
      if (kill.mob.isBoss) {
        mobKills.boss += count
      }
    })

    // Calculate skill usage breakdown
    const skillUsage = {
      basic: 0,
      fire: 0,
      ice: 0,
      lightning: 0,
      light: 0,
    }

    skillUsageData.forEach((skill) => {
      const usage = skill.usageCount

      switch (skill.skill.type) {
        case 'BASIC':
          skillUsage.basic += usage
          break
        case 'FIRE':
          skillUsage.fire += usage
          break
        case 'ICE':
          skillUsage.ice += usage
          break
        case 'LIGHTNING':
          skillUsage.lightning += usage
          break
        case 'LIGHT':
          skillUsage.light += usage
          break
      }
    })

    return {
      mobKills,
      skillUsage,
      consumablesUsed: sessionData?.consumablesUsed ?? 0,
    }
  },

  // NEW METHOD: Process achievements with detailed data
  async processAchievements(userId: string, sessionData: any) {
    const achievementProgress: any[] = []

    // Collect all achievement updates to batch process
    const achievementUpdates: { groupId: string; amount: number; description: string }[] = [
      { groupId: '#001', amount: sessionData.mobKills.total, description: 'Total mobs killed' },
      { groupId: '#002', amount: sessionData.consumablesUsed, description: 'Consumables used' },
      { groupId: '#003', amount: sessionData.mobKills.boss, description: 'Boss mobs killed' },
      { groupId: '#004', amount: sessionData.mobKills.ranged, description: 'Ranged mobs killed' },
      { groupId: '#005', amount: sessionData.mobKills.melee, description: 'Melee mobs killed' },
      { groupId: '#006', amount: sessionData.mobKills.tank, description: 'Tank mobs killed' },
      { groupId: '#007', amount: sessionData.skillUsage.basic, description: 'Basic attacks used' },
      { groupId: '#008', amount: sessionData.skillUsage.fire, description: 'Fire spells used' },
      { groupId: '#009', amount: sessionData.skillUsage.ice, description: 'Ice spells used' },
      {
        groupId: '#010',
        amount: sessionData.skillUsage.lightning,
        description: 'Lightning spells used',
      },
    ]

    // Process each achievement group
    for (const { groupId, amount, description } of achievementUpdates) {
      if (amount <= 0) continue

      const achievements = achievementCache.get(groupId)
      if (!achievements) continue

      // Prepare batch updates for this group
      const batchUpdates = achievements.map((ach) => ({
        achievementId: ach.id,
        amount,
      }))

      // Process all achievements in this group
      const results = await achievement_progress_service.batchIncrementProgress(
        userId,
        batchUpdates
      )

      // Add to response
      results.forEach((result, index) => {
        if (result.progressAdded > 0) {
          achievementProgress.push({
            groupId,
            achievement: achievements[index].title,
            progressAdded: result.progressAdded,
            oldProgress: result.oldProgress,
            newTotal: result.newProgress,
            target: achievements[index].target,
            wasJustCompleted: result.wasJustCompleted,
            description,
          })
        }
      })
    }

    return achievementProgress
  },

  async logCheckpoint({
    sessionId,
    xp,
    gold,
    position,
    skillsUsed,
  }: {
    sessionId: string
    xp: number
    gold: number
    position?: string
    skillsUsed: { skillId: string; uses: number }[]
  }) {
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
    })
    if (!session) {
      const error = new Error('Session not found')
      error.name = 'SessionNotFound'
      throw error
    }

    if (session.endedAt !== null) {
      const error = new Error('Session already ended')
      error.name = 'SessionNotFound'
      throw error
    }

    const checkPoint = await prisma.checkpoint.create({
      data: {
        sessionId,
        xp,
        gold,
        position,
        skillsUsed,
        timestamp: new Date(),
        notes: 'Periodic snapshot',
      },
    })

    return checkPoint
  },
}
