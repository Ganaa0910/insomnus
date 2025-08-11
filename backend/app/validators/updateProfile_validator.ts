import vine from '@vinejs/vine'

export const updateProfileValidator = vine.compile(
  vine.object({
    username: vine.string().minLength(3).maxLength(50).optional(),
    email: vine.string().email().optional(),
    profileImage: vine.string().url().optional(),
    socials: vine
      .object({
        x: vine.string().optional(),
        discord: vine.string().optional(),
      })
      .optional(),
  })
)
