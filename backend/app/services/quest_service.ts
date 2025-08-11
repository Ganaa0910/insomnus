import prisma from '#services/prisma'
import { achievementCache } from '../utils/achievement_cache.js'
import achievement_progress_service from '#services/achievement_progress_service'

export default {
  async getAll() {
    return prisma.quest.findMany()
  },

  async getById(id: string) {
    return prisma.quest.findUnique({
      where: { id },
      include: { users: true },
    })
  },

  async complete(questOnUserId: string) {
    const questOnUser = await prisma.questOnUser.update({
      where: { id: questOnUserId },
      data: {
        isCompleted: true,
        completedAt: new Date(),
      },
      include: {
        quest: true,
      },
    })

    const { userId, quest } = questOnUser

    const groupId = quest.type === 'DAILY' ? '#011' : '#012'
    const achievements = achievementCache.get(groupId)

    if (achievements) {
      for (const ach of achievements) {
        await achievement_progress_service.incrementProgress(userId, ach.id, 1)
        await achievement_progress_service.checkAndComplete(userId, ach.id)
      }
    }

    return questOnUser
  },
}
