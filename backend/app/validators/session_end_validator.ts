import vine from '@vinejs/vine'

export const sessionEndValidator = vine.compile(
  vine.object({
    userId: vine.string().uuid(),
    causeOfDeath: vine.string(),
    enemiesKilled: vine.number().min(0),
    experienceGained: vine.number().min(0).optional(),
    goldEarned: vine.number().min(0),
    maxLevel: vine.number().min(1),
    survivalTime: vine.number().min(1),
  })
)
