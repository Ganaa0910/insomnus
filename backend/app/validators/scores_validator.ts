import vine from '@vinejs/vine'

// export const submitScoreValidator = vine.compile(
//   vine.object({
//     userId: vine.string().uuid(),
//     mapId: vine.string().uuid(),
//     points: vine.number().min(0),
//     survivalTime: vine.number().min(0),
//   })
// )

export const paginationValidator = vine.compile(
  vine.object({
    limit: vine.number().min(1).max(100).optional(),
  })
)

export const uuidParamValidator = vine.compile(
  vine.object({
    id: vine.string().uuid(),
  })
)
