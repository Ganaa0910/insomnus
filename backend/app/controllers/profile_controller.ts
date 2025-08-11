import { HttpContext } from '@adonisjs/core/http'
import user_service from '#services/user_service'
import { responseFormatter } from '../utils/responseFormatter.js'
import { updateProfileValidator } from '#validators/updateProfile_validator'
import prisma from '#services/prisma'
import { STAT_CONFIG } from '../constants/stat_config.js'

export default class ProfileController {
  //1. USER ID buyu 'me' section
  async me({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }
    return response.ok(
      responseFormatter.success(
        {
          id: authUser.userId,
          walletAddress: authUser.walletAddress,
          sessionId: authUser.sessionId,
        },
        'Authorized user info fetched'
      )
    )
  }
  async profile({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }
    const user = await user_service.getByIdOrThrow(authUser.userId)

    const achievements = await user_service.getByIdOrThrow(authUser.userId)

    const profileData = {
      ...user,
      achievements,
    }
    return response.ok(responseFormatter.success(profileData, 'Profile fetched successfully'))
  }

  async updateProfile({ request, authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }
    try {
      console.log('Raw request body:', request.body())
      const payload = await request.validateUsing(updateProfileValidator)

      if (payload.username) {
        const existingUser = await user_service.findByUserName(payload.username)
        if (existingUser && existingUser.id !== authUser.userId) {
          return response.conflict({
            success: false,
            error: { message: 'Username already taken' },
          })
        }
      }
      console.log('Validated payload:', payload)
      if (payload.email) {
        const existingUser = await user_service.findByEmail(payload.email)
        if (existingUser && existingUser.id !== authUser.userId) {
          return response.conflict({
            success: false,
            error: { message: 'Email already taken' },
          })
        }
      }

      const updatedUser = await user_service.updateProfile(authUser.userId, payload)
      return response.ok(responseFormatter.success(updatedUser, 'Profile updated successfully'))
    } catch (error) {
      console.log('Validation error:', error)
      if (error.messages) {
        return response.badRequest({
          success: false,
          error: { message: 'Validation failed', details: error.messages },
        })
      }
      return response.internalServerError({
        success: false,
        error: { message: 'Failed to update profile' },
      })
    }
  }

  // Updated to use authenticated user's ID
  async myAchievements({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }
    await user_service.getByIdOrThrow(authUser.userId)
    const achievements = await user_service.getAchievements(authUser.userId)
    return response.ok(
      responseFormatter.success(achievements, 'Your achievements fetched successfully')
    )
  }

  // Updated to use authenticated user's ID
  async mySkills({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }
    await user_service.getByIdOrThrow(authUser.userId)
    const skills = await user_service.getSkills(authUser.userId)
    return response.ok(responseFormatter.success(skills, 'Your skills fetched successfully'))
  }
  async myScores({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }
    await user_service.getByIdOrThrow(authUser.userId)
    const scores = await user_service.getScores(authUser.userId)
    return response.ok(responseFormatter.success(scores, 'Your scores fetched successfully'))
  }
  async myStats({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }

    const userId = authUser.userId

    const allStats = await prisma.stat.findMany()

    const userStats = await prisma.statOnUser.findMany({
      where: { userId },
    })

    const levelMap = new Map(userStats.map((s) => [s.statId, s.level]))

    const formatted = allStats.map((stat) => {
      const level = levelMap.get(stat.id) ?? 1

      const config = STAT_CONFIG[stat.name as keyof typeof STAT_CONFIG]
      const maxLevel = config?.maxLevel ?? 10
      let upgradeCost = null

      if (config && level < maxLevel) {
        upgradeCost = Math.round(config.baseCost * Math.pow(config.multiplier, level - 1))
      }

      return {
        id: stat.id,
        name: stat.name,
        description: stat.description,
        type: stat.type,
        level,
        maxLevel,
        progress: `${level}/${maxLevel}`,
        isMaxed: level >= maxLevel,
        upgradeCost,
      }
    })

    return response.ok(responseFormatter.success(formatted, 'Your stats fetched successfully'))
  }
  async mySummary({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }

    // Use upsert to find existing or create new with default values
    const summary = await prisma.userSummary.upsert({
      where: { userId: authUser.userId },
      update: {}, // Don't update anything if it exists
      create: {
        userId: authUser.userId,
        totalRuns: 0,
        totalGoldEarned: 0,
        totalKillPoints: 0,
        maxSkillLevel: 0,
        averageSurvival: 0,
        longestSurvival: 0,
      },
    })

    function formatTime(seconds: number): string {
      const minutes = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    return response.ok(
      responseFormatter.success(
        {
          totalRuns: summary.totalRuns,
          maxSkillLevel: summary.maxSkillLevel,
          totalGoldEarned: summary.totalGoldEarned,
          totalKillPoints: summary.totalKillPoints,
          averageSurvival: formatTime(summary.averageSurvival),
          longestSurvival: formatTime(summary.longestSurvival),
        },
        'User game summary fetched successfully'
      )
    )
  }
}
