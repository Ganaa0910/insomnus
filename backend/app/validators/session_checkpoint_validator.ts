import vine from '@vinejs/vine'

export const sessionCheckpointValidator = vine.compile(
  vine.object({
    sessionId: vine.string().uuid(),
    xp: vine.number().min(0),
    gold: vine.number().min(0),
    position: vine.string().optional(),
    skillsUsed: vine.array(
      vine.object({
        skillId: vine.string().uuid(),
        uses: vine.number().min(0),
      })
    ),
  })
)
