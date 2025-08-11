import prisma from '#services/prisma'

export default {
  async getAll() {
    return prisma.achievement.findMany()
  },
  async getById(id: string) {
    return prisma.achievement.findUnique({
      where: { id },
    })
  },
}
