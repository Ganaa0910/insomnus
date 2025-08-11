import prisma from '#services/prisma'

export default {
  // async submitScore(data: { userId: string; mapId: string; points: number; survivalTime: number }) {
  //   const score = await prisma.score.create({
  //     data,
  //     include: {
  //       user: {
  //         select: {
  //           id: true,
  //           username: true,
  //           walletAddress: true,
  //         },
  //       },
  //       map: {
  //         select: {
  //           name: true,
  //           multiplier: true,
  //         },
  //       },
  //     },
  //   })
  //   const xpGained = Math.floor(data.points * score.map.multiplier)
  //   await prisma.user.update({
  //     where: { id: data.userId },
  //     data: {
  //       xp: {
  //         increment: xpGained,
  //       },
  //     },
  //   })
  //   return { ...score, xpGained }
  // },

  async getGlobalLeaderboard(limit: number = 50) {
    return prisma.user.findMany({
      select: {
        id: true,
        username: true,
        walletAddress: true,
        profileImage: true,
        xp: true,
        gold: true,
        summary: {
          select: {
            totalKillPoints: true,
          },
        },
        _count: {
          select: {
            scores: true,
          },
        },
      },
      orderBy: { xp: 'desc' },
      take: limit,
    })
  },

  async getMapLeaderBoard(mapId: string, limit: number = 50) {
    const mapExist = await prisma.map.findUnique({
      where: { id: mapId },
      select: { id: true },
    })

    if (!mapExist) return null

    return prisma.score.findMany({
      where: { mapId },
      orderBy: [{ points: 'desc' }, { survivalTime: 'desc' }, { createdAt: 'asc' }],
      take: limit,
      include: {
        user: {
          select: {
            id: true,
            username: true,
            walletAddress: true,
            profileImage: true,
          },
        },
      },
    })
  },
  async getUserStats(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        scores: {
          include: {
            map: {
              select: {
                name: true,
                multiplier: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        _count: {
          select: {
            scores: true,
            achievements: true,
          },
        },
      },
    })
    if (!user) return null

    const usersWithHigherXp = await prisma.user.count({
      where: { xp: { gt: user.xp } },
    })

    const bestScore = user.scores.length > 0 ? Math.max(...user.scores.map((s) => s.points)) : 0

    return {
      user: {
        id: user.id,
        username: user.username,
        walletAddress: user.walletAddress,
        profileImage: user.profileImage,
        xp: user.xp,
        gold: user.gold,
      },
      stats: {
        globalRank: usersWithHigherXp + 1,
        totalGames: user._count.scores,
        bestScore,
        achievements: user._count.achievements,
      },
      recentScores: user.scores,
    }
  },
}
