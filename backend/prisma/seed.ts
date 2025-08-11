// prisma/seed.ts
import prisma from '#services/prisma'
import { readFile } from 'fs/promises'

const mobMapNameLookup: Record<string, string> = {
  'Main #001': 'Main',
  'Gold map #002': 'Gold Mines',
  'EXP map #003': 'XP Laboratory',
  'Boss Map #005': 'Boss Arena',
}

async function resetTables() {
  console.log('🔄 Resetting tables...')

  await prisma.mobKillOnSession.deleteMany()
  await prisma.skillOnSession.deleteMany()
  await prisma.runeOnSession.deleteMany()
  await prisma.checkpoint.deleteMany()
  await prisma.suspicionFlag.deleteMany()
  await prisma.session.deleteMany()

  await prisma.score.deleteMany()
  await prisma.portal.deleteMany()
  await prisma.mob.deleteMany()
  await prisma.map.deleteMany()

  await prisma.questOnUser.deleteMany()
  await prisma.quest.deleteMany()

  await prisma.achievementOnUser.deleteMany()
  await prisma.achievement.deleteMany()

  await prisma.statOnUser.deleteMany()
  await prisma.stat.deleteMany()

  await prisma.skill.deleteMany()
  await prisma.rune.deleteMany()

  await prisma.user.deleteMany()

  console.log('✅ All tables reset')
}

async function seedMaps() {
  const maps = [
    { name: 'Main', multiplier: 1.0, isBossArena: false },
    { name: 'Gold Mines', multiplier: 1.1, isBossArena: false, timeLimit: 180 },
    { name: 'XP Laboratory', multiplier: 1.0, isBossArena: false, timeLimit: 180 },
    { name: 'Chaos Realm', multiplier: 2.0, isBossArena: false, timeLimit: 300 },
    { name: 'Time Distortion', multiplier: 1.5, isBossArena: false },
    { name: 'Boss Arena', multiplier: 1.5, isBossArena: true },
  ]

  for (const map of maps) {
    await prisma.map.create({
      data: map,
    })
  }
  console.log('✅ Maps seeded')
}

async function seedMobs() {
  const data = await readFile(new URL('./mobs_seed_data.json', import.meta.url), 'utf-8')
  const mobs = JSON.parse(data)

  for (const mob of mobs) {
    const mapName = mobMapNameLookup[mob.mapName]
    const map = await prisma.map.findUnique({ where: { name: mapName } })
    if (!map) throw new Error(`Map not found for mob: ${mob.name}`)

    await prisma.mob.create({
      data: {
        name: mob.name,
        type: mob.type,
        assetFolder: mob.name.toLowerCase().replace(/\s+/g, '_'),
        mapId: map.id,
        isBoss: false,
        wave: null,
      },
    })
  }
  console.log('✅ Mobs seeded')
}

async function seedAchievements() {
  const data = await readFile(new URL('./achievement_seed_data.json', import.meta.url), 'utf-8')
  const rawAchievements = JSON.parse(data)

  for (const [index, item] of rawAchievements.entries()) {
    await prisma.achievement.create({
      data: {
        tokenId: index + 1,
        title: item.title,
        description: item.description || '',
        tier: item.tier,
        groupId: item.groupId,
        category: item.category,
        points: item.points,
        target: item.target,
      },
    })
  }

  console.log(`✅ ${rawAchievements.length} Achievements seeded with tokenId`)
}

async function seedQuests() {
  const data = await readFile(new URL('./quest_seed_data.json', import.meta.url), 'utf-8')
  const quests = JSON.parse(data)

  for (const quest of quests) {
    await prisma.quest.create({
      data: {
        title: quest.title,
        description: `${quest.objective} (${quest.targetMin}-${quest.targetMax})`,
        type: quest.type,
        objective: quest.objective,
        targetMin: quest.targetMin,
        targetMax: quest.targetMax,
        reward: quest.reward,
        isActive: quest.isActive,
      },
    })
  }

  console.log('✅ Quests seeded')
}

async function seedSkills() {
  const data = await readFile(new URL('./skill_seed_data.json', import.meta.url), 'utf-8')
  const skills = JSON.parse(data)

  for (const skill of skills) {
    await prisma.skill.create({
      data: {
        name: skill.name,
        type: skill.type,
        maxStats: skill.maxStars,
      },
    })
  }
  console.log('✅ Skills seeded')
}

// async function seedStats() {
//   const data = await readFile(new URL('./stat_seed_data.json', import.meta.url), 'utf-8')
//   const stats = JSON.parse(data)

//   for (const stat of stats) {
//     await prisma.stat.create({
//       data: {
//         name: stat.name,
//         description: stat.description,
//         type: stat.type,
//       },
//     })
//   }

//   console.log('✅ Stats seeded')
// }
async function seedUsers() {
  const data = await readFile(new URL('./user_seed_data.json', import.meta.url), 'utf-8')
  const users = JSON.parse(data)

  for (const user of users) {
    await prisma.user.create({
      data: {
        username: user.username,
        walletAddress: user.walletAddress,
        profileImage: user.profileImage,
        xp: user.xp,
        gold: user.gold,
      },
    })
  }
}
async function seedStats() {
  const stats = [
    {
      name: 'Strength',
      type: 'MAX_HEALTH',
      description: 'Increase max health',
      maxLevel: 15,
    },
    {
      name: 'Agility',
      type: 'MOVESPEED',
      description: 'Increase movespeed',
      maxLevel: 12,
    },
    {
      name: 'Intelligence',
      type: 'COOLDOWN_REDUCTION',
      description: 'Decrease cooldown',
      maxLevel: 10,
    },
    {
      name: 'Attack Damage',
      type: 'DAMAGE_BOOST',
      description: 'Increase attack damage',
      maxLevel: 15,
    },
    {
      name: 'Attack Range',
      type: 'ATTACK_RANGE',
      description: 'Increase attack range',
      maxLevel: 10,
    },
    {
      name: 'Pick up radius',
      type: 'PICKUP_RADIUS',
      description: 'Increase range for item or XP collection',
      maxLevel: 12,
    },
    {
      name: 'HP regen',
      type: 'HP_REGEN',
      description: 'Increase HP regeneration rate',
      maxLevel: 10,
    },
  ]

  for (const stat of stats) {
    await prisma.stat.upsert({
      where: { name: stat.name },
      update: {},
      create: {
        name: stat.name,
        description: stat.description,
        type: stat.type as any,
        maxLevel: stat.maxLevel,
      },
    })
  }

  console.log('✅ Stats seeded (with friendly names)')
}

async function main() {
  // Reset all tables first
  await resetTables()

  // Seed all data
  await seedMaps()
  await seedMobs()
  await seedAchievements()
  await seedQuests()
  await seedSkills()
  await seedStats()
  await seedUsers()

  console.log('🎉 Seeding completed successfully!')
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error('❌ Seeding failed:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
