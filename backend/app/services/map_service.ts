import prisma from '#services/prisma'
export default {
  async getAll() {
    return prisma.map.findMany()
  },
  async getById(id: string) {
    return prisma.map.findUnique({
      where: { id },
      include: { sourcePortals: true, targetPortals: true },
    })
  },
}
