import { HttpContext } from '@adonisjs/core/http'
import achievemt_service from '#services/achievemt_service'
import achievement_progress_service from '#services/achievement_progress_service'
import { achievementValidator } from '#validators/achivement_validator'
import { Exception } from '@adonisjs/core/exceptions'
import { responseFormatter } from '../utils/responseFormatter.js'

export default class AchievementsController {
  async index({ response }: HttpContext) {
    const achievements = await achievemt_service.getAll()
    return response.ok(responseFormatter.success(achievements, 'Achievements fetched successfully'))
  }
  async show({ params, response }: HttpContext) {
    const payload = await achievementValidator.validate(params)

    const map = await achievemt_service.getById(payload.id)

    if (!map) {
      throw new Exception('Achievement not found ', { status: 404 })
    }
    return response.ok(responseFormatter.success(map, 'Achievement fetched successfully'))
  }
  async progressIndex({ authUser, response }: HttpContext) {
    console.log('HIT /achievements/progress')
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }

    const progresses = await achievement_progress_service.getIncompleteAchievements(authUser.userId)

    return response.ok(responseFormatter.success(progresses, 'Fetched achievement progress'))
  }
  async incrementProgress({ authUser, response, request, params }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }

    const amount = request.input('amount', 1)

    const progress = await achievement_progress_service.incrementProgress(
      authUser.userId,
      params.id,
      amount
    )

    return response.ok(responseFormatter.success(progress, 'Progress incremented'))
  }
  async checkProgress({ authUser, response, params }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }

    await achievement_progress_service.checkAndComplete(authUser.userId, params.id)

    return response.ok(responseFormatter.success(null, 'Checked and updated achievement'))
  }
  async checkIncomplete({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }

    const progresses = await achievement_progress_service.getIncompleteAchievements(authUser.userId)

    return response.ok(responseFormatter.success(progresses, 'Incomplete achievements'))
  }
}
