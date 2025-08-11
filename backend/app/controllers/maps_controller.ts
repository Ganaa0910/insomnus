import { HttpContext } from '@adonisjs/core/http'
import map_service from '#services/map_service'
import { mapValidator } from '#validators/map_validator'
import { Exception } from '@adonisjs/core/exceptions'
import { responseFormatter } from '../utils/responseFormatter.js'

export default class MapsController {
  async index({ response }: HttpContext) {
    const maps = await map_service.getAll()
    return response.ok(responseFormatter.success(maps, 'Maps fetched successfully'))
  }

  async show({ params, response }: HttpContext) {
    const payload = await mapValidator.validate(params)

    const map = await map_service.getById(payload.id)

    if (!map) {
      throw new Exception('Map not found ', { status: 404 })
    }
    return response.ok(responseFormatter.success(map, 'Map fetched successfully'))
  }
}
