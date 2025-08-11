import vine from '@vinejs/vine'

export const mapValidator = vine.compile(
  vine.object({
    id: vine.string().uuid().trim(),
  })
)
