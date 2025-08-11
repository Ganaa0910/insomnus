import { HttpContext } from '@adonisjs/core/http'
import quest_service from '#services/quest_service'
import { questValidator } from '#validators/quest_validator'
import { Exception } from '@adonisjs/core/exceptions'
import { responseFormatter } from '../utils/responseFormatter.js'

export default class QuestController {
  async index({ response }: HttpContext) {
    const quests = await quest_service.getAll()
    return response.ok(responseFormatter.success(quests, 'Qeusts fetched successfully'))
  }

  async show({ params, response }: HttpContext) {
    const payload = await questValidator.validate(params)

    const quest = await quest_service.getById(payload.id)

    if (!quest) {
      throw new Exception('Quest not found', { status: 404 })
    }

    return response.ok(responseFormatter.success(quest, 'Quest fetched successfully'))
  }

  async complete({ params, response }: HttpContext) {
    try {
      const result = await quest_service.complete(params.id)

      return response.ok(
        responseFormatter.success(result, 'Quest completed and achievement progress updated')
      )
    } catch (error) {
      return response.badRequest(responseFormatter.error('Failed to complete quest', 'QUEST_ERROR'))
    }
  }
}
