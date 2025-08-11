import vine from '@vinejs/vine'

export const sessionStarterValidator = vine.compile(
  vine.object({
    userId: vine.string().uuid(),
    mapId: vine.string().uuid(),
  })
)
