import { HttpContext } from '@adonisjs/core/http'
import authService from '#services/auth_service'
import { responseFormatter } from '../utils/responseFormatter.js'

export default class AuthController {
  async connect({ request, response }: HttpContext) {
    try {
      const payload = request.only(['walletAddress', 'signature', 'message', 'timestamp'])
      const token = await authService.handleWalletConnect(payload)
      return response.ok(responseFormatter.success(token, 'Wallet connected succesfully'))
    } catch (error) {
      return response.badRequest(
        responseFormatter.error('Wallet connection failed', 'AUTH_CONNECT_ERROR', error.message)
      )
    }
  }
}
