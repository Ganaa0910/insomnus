import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'

export default class HttpExceptionHandler extends ExceptionHandler {
  constructor() {
    super()
  }

  async handle(error: any, ctx: HttpContext) {
    const { response, logger } = ctx

    if (!error.code || error.status >= 500) {
      logger.error(error)
    }

    if (error.code === 'E_VALIDATION_ERROR') {
      return response.status(422).send({
        status: false,
        errors: {
          code: 'E_VALIDATION_ERROR',
          message: 'Validation failed',
          details: error.message,
        },
      })
    }

    if (error.code === 'E_UNAUTHORIZED_ACCESS') {
      return response.status(401).send({
        status: false,
        message: {
          code: 'E_VALIDATION',
        },
      })
    }

    if (error.code === 'P2025') {
      return response.status(404).send({
        success: false,
        error: {
          code: 'P2025',
          message: 'Resource not found',
        },
      })
    }

    if (error.code === 'P2002') {
      return response.status(409).send({
        status: false,
        error: {
          code: 'P2002',
          message: 'Resource already exists',
        },
      })
    }

    if (error.status === 'E_ROW_NOT_FOUND') {
      return response.status(404).send({
        status: false,
        message: 'Resource not found',
      })
    }

    if (error.status === 404) {
      return response.status(404).send({
        status: false,
        message: 'Route not found',
      })
    }

    return response.status(error.status || 500).send({
      status: false,
      message: error.message || 'Internal Server Error',
      ...(app.inDev && { stack: error.stack }),
    })
  }
}
