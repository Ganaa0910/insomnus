import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class PlayerOwnershipMiddleware {
  async handle({ authUser, response }: HttpContext, next: NextFn) {
    if (!authUser || !authUser.userId) {
      return response.unauthorized({
        success: false,
        error: { message: 'Missing user from token' },
      })
    }

    await next()
  }
}
