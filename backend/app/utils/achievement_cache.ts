// achievement_cache.ts
import prisma from '#services/prisma'

export const achievementCache = new Map<
  string,
  { id: string; title: string; tier: number; target: number }[]
>()

export async function loadAchievements() {
  const achievements = await prisma.achievement.findMany()

  for (const ach of achievements) {
    if (!ach.groupId) continue
    if (!achievementCache.has(ach.groupId)) {
      achievementCache.set(ach.groupId, [])
    }
    achievementCache.get(ach.groupId)!.push({
      id: ach.id,
      title: ach.title,
      tier: ach.tier,
      target: ach.target,
    })
  }

  for (const list of achievementCache.values()) {
    list.sort((a, b) => a.tier - b.tier)
  }
}
