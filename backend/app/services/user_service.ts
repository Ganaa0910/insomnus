import prisma from '#services/prisma'
import { Prisma } from '@prisma/client'

export default {
  async create(data: Prisma.UserCreateInput) {
    return prisma.user.create({ data })
  },
  async getAll() {
    return prisma.user.findMany()
  },
  async getByIdOrThrow(id: string) {
    return prisma.user.findUniqueOrThrow({ where: { id } })
  },
  async getAchievements(userId: string) {
    return prisma.achievementOnUser.findMany({ where: { userId }, include: { achievement: true } })
  },
  async getSkills(userId: string) {
    return prisma.statOnUser.findMany({ where: { userId }, include: { stat: true } })
  },
  async getScores(userId: string) {
    return prisma.score.findMany({ where: { userId } })
  },
  async findByUserName(username: string) {
    return prisma.user.findUnique({
      where: { username },
    })
  },
  async findByEmail(email: string) {
    return prisma.user.findFirst({
      where: { email },
    })
  },
  async updateProfile(
    userId: string,
    data: {
      username?: string
      email?: string
      profileImage?: string
      socials?: { x?: string; discord?: string }
    }
  ) {
    const updateData: any = {}

    if (data.username) updateData.username = data.username
    if (data.email) updateData.email = data.email
    if (data.profileImage) updateData.profileImage = data.profileImage
    if (data.socials) updateData.socials = data.socials

    // console.log('Updating user:', userId, 'with data:', data)
    // console.log('Update data:', updateData) // Debug
    return prisma.user.update({
      where: { id: userId },
      data: {
        ...data,
        ...(data.socials && { socials: data.socials }),
      },
      select: {
        id: true,
        username: true,
        email: true,
        profileImage: true,
        socials: true,
        xp: true,
        gold: true,
        createdAt: true,
      },
    })
  },
}
