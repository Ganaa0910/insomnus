import type { HttpContext } from '@adonisjs/core/http'
import nftService from '#services/nft_service'

export default class NftController {
  async metadata({ params, response }: HttpContext) {
    const tokenId = Number(params.id)

    if (isNaN(tokenId)) {
      return response.badRequest({ error: 'Invalid token ID' })
    }

    try {
      const metadata = await nftService.getMetaDataByTokenId(tokenId)
      return response.json(metadata)
    } catch (error) {
      return response.notFound({ error: 'Achievement not found' })
    }
  }
}
