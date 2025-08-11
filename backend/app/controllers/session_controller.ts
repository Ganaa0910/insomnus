import { HttpContext } from '@adonisjs/core/http'
import { sessionStarterValidator } from '#validators/session_validator'
import { sessionEndValidator } from '#validators/session_end_validator'
import { sessionCheckpointValidator } from '#validators/session_checkpoint_validator'
import session_service from '#services/session_service'
import { responseFormatter } from '../utils/responseFormatter.js'

export default class SessionController {
  async start({ request, response }: HttpContext) {
    try {
      // console.log('===DEBUG START ===')
      // console.log(request.headers())
      // console.log('Authenticated user:', authUser)

      const payload = await request.validateUsing(sessionStarterValidator)
      const session = await session_service.start(payload)

      return response.ok(responseFormatter.success(session, 'Session started successfully'))
    } catch (error) {
      if (error.message) {
        console.error(error.message)
        return response.badRequest(responseFormatter.error(error.message))
      }
      return response.badRequest(responseFormatter.error(error.message))
    }
  }
  async end({ request, response }: HttpContext) {
    try {
      const payload = await request.validateUsing(sessionEndValidator)
      const result = await session_service.end(payload)

      return response.ok(responseFormatter.success(result, 'Session ended successfully'))
    } catch (error) {
      console.error(error.messages ?? error)
      if (error.messages) {
        return response.badRequest(responseFormatter.error(error.messages))
      }

      if (error.name === 'SessionNotFound') {
        return response.notFound(responseFormatter.error(error.message))
      }

      return response.internalServerError(responseFormatter.error(error.message, error.message))
    }
  }
  async checkpoint({ request, response }: HttpContext) {
    try {
      const payload = await request.validateUsing(sessionCheckpointValidator)
      const checkpoint = await session_service.logCheckpoint(payload)

      return response.ok(responseFormatter.success(checkpoint, 'Checkpoint logged'))
    } catch (error) {
      if (error.messages) {
        return response.badRequest(responseFormatter.error(error.messages))
      }
      console.log(error.messages)

      if (error.name === 'Session Not Found') {
        return response.notFound(responseFormatter.error(error.messages))
      }

      return response.internalServerError(responseFormatter.error(error.message))
    }
  }
}
