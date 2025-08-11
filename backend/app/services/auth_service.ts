import env from '#start/env'
import jwt from 'jsonwebtoken'
import { ethers } from 'ethers'
import { v4 as uuidv4 } from 'uuid'
import prisma from '#services/prisma'

interface WalletConnectPayload {
  walletAddress: string
  signature: string
  message: string
  timestamp: number
}

class AuthService {
  /**
   * Verifies the signature from the client.
   */
  private verifySignature(walletAddress: string, message: string, signature: string): boolean {
    const recoveredAddress = ethers.verifyMessage(message, signature)
    return recoveredAddress.toLowerCase() === walletAddress.toLowerCase()
  }

  /**
   * Generates an access token with player ID and wallet address.
   */
  private generateJWT(userId: string, walletAddress: string): string {
    const payload = { userId, walletAddress, sessionId: uuidv4() }
    return jwt.sign(payload, env.get('JWT_SECRET_KEY'), { expiresIn: '12h' })
  }

  /**
   * Handles the wallet connection request.
   */
  public async handleWalletConnect(payload: WalletConnectPayload) {
    const { walletAddress, signature, message } = payload

    // Optional: Replay protection based on timestamp can be added here

    const isValid = this.verifySignature(walletAddress, message, signature)
    if (!isValid) {
      throw new Error('Invalid wallet signature')
    }

    let user = await prisma.user.findUnique({
      where: { walletAddress },
      select: {
        id: true,
        username: true,
        walletAddress: true,
        xp: true,
        gold: true,
        profileImage: true,
        createdAt: true,
      },
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          walletAddress,
          username: `Player_${walletAddress.slice(2, 8)}`,
        },
        select: {
          id: true,
          username: true,
          walletAddress: true,
          xp: true,
          gold: true,
          profileImage: true,
          createdAt: true,
        },
      })
    }

    const token = this.generateJWT(user.id, walletAddress)

    return {
      token,
      user,
      expiresIn: 90000, // 15 minutes
    }
  }
}

export default new AuthService()
