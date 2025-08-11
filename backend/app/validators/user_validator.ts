import vine from '@vinejs/vine'

export const userIdValidator = vine.compile(
  vine.object({
    id: vine.string().uuid().trim(),
  })
)
