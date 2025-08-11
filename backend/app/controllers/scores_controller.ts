import { responseFormatter } from '../utils/responseFormatter.js'
import score_service from '#services/score_service'
import { HttpContext } from '@adonisjs/core/http'
import {
  // submitScoreValidator,
  paginationValidator,
  uuidParamValidator,
} from '#validators/scores_validator'

export default class ScoresController {
  // async store({ request, response }: HttpContext) {
  //   try {
  //     const payload = await request.validateUsing(submitScoreValidator)
  //     const result = await score_service.submitScore(payload)

  //     if (!result) {
  //       return response.badRequest(
  //         responseFormatter.error('Score submission failed', 'SCORE_SUBMIT_ERROR')
  //       )
  //     }

  //     return response.created(responseFormatter.success(result, 'Score submitted successfully'))
  //   } catch (error) {
  //     if (error.messages) {
  //       return response.badRequest(
  //         responseFormatter.error('Validation failed', 'VALIDATION_ERROR', error.messages)
  //       )
  //     }
  //     return response.internalServerError(
  //       responseFormatter.error('Internal server error', 'SERVER_ERROR')
  //     )
  //   }
  // }
  async global({ request, response }: HttpContext) {
    try {
      const { limit } = await request.validateUsing(paginationValidator)
      const leaderboard = await score_service.getGlobalLeaderboard(limit)

      const formattedLeaderboard = leaderboard.map((user, index) => ({
        rank: index + 1,
        id: user.id,
        username: user.username,
        address: user.walletAddress,
        profileImage: user.profileImage,
        experience: user.xp,
        gold: user.gold,
        totalGames: user._count.scores,
        killPoints: user.summary?.totalKillPoints ?? 0,
      }))

      return response.ok(
        responseFormatter.success(formattedLeaderboard, 'Global leaderobard fetched successfully')
      )
    } catch (error) {
      if (error.messages) {
        return response.badRequest(
          responseFormatter.error('Invalid parameters', 'VALIDATION_ERROR', error.messages)
        )
      }
    }
    return response.internalServerError(
      responseFormatter.error('Failed to fetch global leaderboard', 'LEADERBOARD_ERROR')
    )
  }

  async byMap({ request, response }: HttpContext) {
    try {
      const { id: mapId } = await request.validateUsing(uuidParamValidator, {
        data: { id: request.param('mapId') },
      })
      const { limit } = await request.validateUsing(paginationValidator)

      const leaderboard = await score_service.getMapLeaderBoard(mapId, limit)

      if (!leaderboard) {
        return response.notFound(
          responseFormatter.error('Leaderboard for this map not found', 'MAP_LEADERBOARD_NOT_FOUND')
        )
      }

      const formattedLeaderboard = leaderboard.map((score, index) => ({
        rank: index + 1,
        id: score.id,
        player: score.user.username,
        address: score.user.walletAddress,
        profileImage: score.user.profileImage,
        points: score.points,
        survivalTime: score.survivalTime,
        createdAt: score.createdAt,
      }))

      return response.ok(
        responseFormatter.success(formattedLeaderboard, 'Map leaderboard fetched successfully')
      )
    } catch (error) {
      if (error.messages) {
        return response.badRequest(
          responseFormatter.error('Invalid map ID', 'VALIDATION_ERROR', error.messages)
        )
      }
      return response.internalServerError(
        responseFormatter.error('Failed to fetch map leaderboard', 'MAP_LEADERBOARD_ERROR')
      )
    }
  }

  async userStats({ request, response }: HttpContext) {
    try {
      const { id: userId } = await request.validateUsing(uuidParamValidator, {
        data: { id: request.param('userId') },
      })

      const stats = await score_service.getUserStats(userId)

      if (!stats) {
        return response.notFound(responseFormatter.error('User not found', 'USER_NOT_FOUND'))
      }

      return response.ok(responseFormatter.success(stats, 'User statistics fetched successfully'))
    } catch (error) {
      if (error.messages) {
        return response.badRequest(
          responseFormatter.error('Invalid user ID', 'VALIDATION_ERROR', error.messages)
        )
      }
      return response.internalServerError(
        responseFormatter.error('Failed to fetch user statistics', 'USER_STATS_ERROR')
      )
    }
  }
}
