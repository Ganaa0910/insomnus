import prisma from '#services/prisma'

export default {
  async getOrCreateProgress(userId: string, achievementId: string) {
    const existing = await prisma.achievementProgress.findUnique({
      where: { userId_achievementId: { userId, achievementId } },
    })

    if (existing) return existing

    await prisma.achievement.findUniqueOrThrow({
      where: { id: achievementId },
    })

    return await prisma.achievementProgress.create({
      data: { userId, achievementId },
    })
  },

  async incrementProgress(userId: string, achievementId: string, amount: number) {
    const progress = await this.getOrCreateProgress(userId, achievementId)

    if (progress.isCompleted)
      return {
        ...progress,
        oldProgress: progress.progress,
        progressAdded: 0,
      }

    const updated = await prisma.achievementProgress.update({
      where: { userId_achievementId: { userId, achievementId } },
      data: { progress: { increment: amount } },
    })

    await this.checkAndComplete(userId, achievementId)

    return {
      ...updated,
      oldProgress: progress.progress,
      progressAdded: amount,
    }
  },

  // NEW: Optimized batch increment for session end
  async batchIncrementProgress(
    userId: string,
    updates: { achievementId: string; amount: number }[]
  ) {
    const results = []

    for (const { achievementId, amount } of updates) {
      if (amount <= 0) continue

      const progress = await this.getOrCreateProgress(userId, achievementId)

      if (progress.isCompleted) {
        results.push({
          achievementId,
          oldProgress: progress.progress,
          newProgress: progress.progress,
          progressAdded: 0,
          wasCompleted: true,
        })
        continue
      }

      const updated = await prisma.achievementProgress.update({
        where: { userId_achievementId: { userId, achievementId } },
        data: { progress: { increment: amount } },
      })

      // Check if achievement was completed with this update
      const achievement = await prisma.achievement.findUniqueOrThrow({
        where: { id: achievementId },
      })

      let wasJustCompleted = false
      if (updated.progress >= achievement.target && !updated.isCompleted) {
        await prisma.$transaction([
          prisma.achievementProgress.update({
            where: { userId_achievementId: { userId, achievementId } },
            data: { isCompleted: true },
          }),
          prisma.achievementOnUser.create({
            data: { userId, achievementId },
          }),
        ])
        wasJustCompleted = true
      }

      results.push({
        achievementId,
        oldProgress: progress.progress,
        newProgress: updated.progress,
        progressAdded: amount,
        wasCompleted: progress.isCompleted,
        wasJustCompleted,
      })
    }

    return results
  },

  async checkAndComplete(userId: string, achievementId: string) {
    const [progress, achievement] = await Promise.all([
      this.getOrCreateProgress(userId, achievementId),
      prisma.achievement.findUniqueOrThrow({ where: { id: achievementId } }),
    ])

    if (progress.isCompleted || progress.progress < achievement.target) return

    await prisma.$transaction([
      prisma.achievementProgress.update({
        where: { userId_achievementId: { userId, achievementId } },
        data: { isCompleted: true },
      }),
      prisma.achievementOnUser.create({
        data: { userId, achievementId },
      }),
    ])
  },

  async getIncompleteAchievements(userId: string) {
    return prisma.achievementProgress.findMany({
      where: {
        userId,
        isCompleted: false,
      },
      include: {
        achievement: true,
      },
    })
  },
}
