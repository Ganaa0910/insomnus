import vine from '@vinejs/vine'

export const questValidator = vine.compile(
  vine.object({
    id: vine.string().uuid().trim(),
  })
)
