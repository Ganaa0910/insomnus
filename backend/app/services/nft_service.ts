import prisma from '#services/prisma'
import { badgeImageMap } from '../constants/badgeImageMap.js'

export default {
  async getMetaDataByTokenId(tokenId: number) {
    const achievement = await prisma.achievement.findUnique({
      where: { tokenId },
    })

    if (!achievement) throw new Error('AchievementNotFound')

    const imageUrl = badgeImageMap[achievement.tier] ?? badgeImageMap[1]

    return {
      name: achievement.title,
      description: achievement.description,
      image: imageUrl,
      tier: achievement.tier,
    }
  },
}
