import vine from '@vinejs/vine'

export const achievementValidator = vine.compile(
  vine.object({
    id: vine.string().uuid().trim(),
  })
)
