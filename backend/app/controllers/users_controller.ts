import { HttpContext } from '@adonisjs/core/http'
import user_service from '#services/user_service'
import { userIdValidator } from '#validators/user_validator'
import { responseFormatter } from '../utils/responseFormatter.js'

export default class UsersController {
  // async store({ params, response }: HttpContext) {
  //   const payload = await userIdValidator.validate(params)
  //   const user = await user_service.create(payload)
  //   return response.ok(responseFormatter.success(user, 'User created successfully'))
  // }

  async show({ params, response }: HttpContext) {
    const user = await user_service.getByIdOrThrow(params.id)
    return response.ok(responseFormatter.success(user, 'User fetched successfully'))
  }

  //2 Admin access
  async achievements({ params, response }: HttpContext) {
    const payload = await userIdValidator.validate(params)
    console.log(payload)
    await user_service.getByIdOrThrow(payload.id)
    const achievements = await user_service.getAchievements(payload.id)
    return response.ok(
      responseFormatter.success(achievements, 'User achievements fetched successfully')
    )
  }

  async skills({ params, response }: HttpContext) {
    const payload = await userIdValidator.validate(params)
    await user_service.getByIdOrThrow(payload.id)
    const skills = await user_service.getSkills(payload.id)
    return response.ok(responseFormatter.success(skills, 'User skills fetched successfully'))
  }

  // async runes({ params, response }: HttpContext) {
  //   const payload = await userIdValidator.validate(params)
  //   await user_service.getByIdOrThrow(payload.id)
  //   const runes = await user_service.getRunes(payload.id)
  //   return response.ok(responseFormatter.success(runes, 'User runes fetched successfully'))
  // }

  async scores({ params, response }: HttpContext) {
    const payload = await userIdValidator.validate(params)
    await user_service.getByIdOrThrow(payload.id)
    const scores = await user_service.getScores(payload.id)
    return response.ok(responseFormatter.success(scores, 'User scores fetched successfully'))
  }
  async index({ response }: HttpContext) {
    const users = await user_service.getAll()
    return response.ok(responseFormatter.success(users, 'Users fetched successfully'))
  }
}
