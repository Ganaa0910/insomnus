import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import jwt from 'jsonwebtoken'
import env from '#start/env'

export default class AuthMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    // console.log('=== AUTH MIDDLEWARE DEBUG ===')
    // console.log('Route:', ctx.request.url())

    const authHeader = ctx.request.header('Authorization')
    // console.log('Auth header exists:', !!authHeader)

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log('No valid auth header')
      return ctx.response.unauthorized({
        success: false,
        error: {
          message: 'Missing or invalid authorization header',
        },
      })
    }

    const token = authHeader.split(' ')[1]
    // console.log('Token extracted:', token.substring(0, 20) + '...')

    try {
      // console.log('About to verify token...')
      const decoded = jwt.verify(token, env.get('JWT_SECRET_KEY')) as {
        userId: string
        walletAddress: string
        sessionId: string
      }

      // console.log('Token decoded successfully:', decoded)

      ctx.authUser = decoded

      console.log('authUser set on context')

      await next()
    } catch (error) {
      console.log('Token verification failed:', error.message)
      return ctx.response.unauthorized({
        success: false,
        error: { message: 'Invalid or expired token' },
      })
    }
  }
}
