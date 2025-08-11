import statUpgradeService from '#services/stat_upgrade_service'
import { HttpContext } from '@adonisjs/core/http'
import { responseFormatter } from '../utils/responseFormatter.js'
import { calculateUserBonuses } from '#services/stat_bonus_service'

export default class StatsController {
  async upgrade({ authUser, request, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized({
        success: false,
        error: { message: 'Authentication required' },
      })
    }

    const { statId } = request.body()
    //Hello world
    try {
      const result = await statUpgradeService.upgradeStat(authUser.userId, statId)

      return response.ok(responseFormatter.success(result, 'Stat upgraded successfully'))
    } catch (error) {
      console.error('[StatUpgrade Error]', error)

      if (error.name === 'UserNotFound') {
        return response.notFound(responseFormatter.error('User not found', 'USER_NOT_FOUND'))
      }

      if (error.name === 'StatNotFound') {
        return response.notFound(responseFormatter.error('Stat not found', 'STAT_NOT_FOUND'))
      }

      return response.internalServerError(
        responseFormatter.error(error.message || 'Server error', 'INTERNAL_ERROR')
      )
    }
  }
  async bonuses({ authUser, response }: HttpContext) {
    if (!authUser) {
      return response.unauthorized(responseFormatter.error('Unauthorized', 'UNAUTHORIZED'))
    }

    const bonuses = await calculateUserBonuses(authUser.userId)
    return response.ok(responseFormatter.success(bonuses, 'Bonuses calculated'))
  }
}
