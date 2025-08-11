declare module '@adonisjs/core/http' {
  interface HttpContext {
    authUser?: {
      userId: string
      walletAddress: string
      sessionId: string
    }
  }
}
