import vine from '@vinejs/vine'

export const userStoreValidator = vine.compile(
  vine.object({
    id: vine.string().uuid().trim(),
    usenrame: vine.string(),
  })
)
