/*
  Warnings:

  - You are about to drop the `RuneOnUser` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SkillOnUser` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "StatType" AS ENUM ('MAX_HEALTH', 'MOVESPEED', 'COOLDOWN_REDUCTION', 'DASH', 'DAMAGE_BOOST');

-- CreateEnum
CREATE TYPE "MobType" AS ENUM ('MELEE', 'RANGED', 'TANK', 'MAGE');

-- DropForeignKey
ALTER TABLE "RuneOnUser" DROP CONSTRAINT "RuneOnUser_runeId_fkey";

-- DropForeignKey
ALTER TABLE "RuneOnUser" DROP CONSTRAINT "RuneOnUser_userId_fkey";

-- DropForeignKey
ALTER TABLE "SkillOnUser" DROP CONSTRAINT "SkillOnUser_skillId_fkey";

-- DropForeignKey
ALTER TABLE "SkillOnUser" DROP CONSTRAINT "SkillOnUser_userId_fkey";

-- DropTable
DROP TABLE "RuneOnUser";

-- DropTable
DROP TABLE "SkillOnUser";

-- CreateTable
CREATE TABLE "Stat" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "type" "StatType" NOT NULL,

    CONSTRAINT "Stat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StatOnUser" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "statId" TEXT NOT NULL,
    "level" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "StatOnUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SkillOnSession" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "skillId" TEXT NOT NULL,
    "starsUsed" INTEGER NOT NULL DEFAULT 1,
    "usageCount" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "SkillOnSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RuneOnSession" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "runeId" TEXT NOT NULL,
    "rarity" "RuneRarity" NOT NULL,
    "stackLevel" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "RuneOnSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mob" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "MobType" NOT NULL,
    "assetFolder" TEXT NOT NULL,
    "mapId" TEXT NOT NULL,
    "isBoss" BOOLEAN NOT NULL DEFAULT false,
    "wave" INTEGER,

    CONSTRAINT "Mob_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MobKillOnSession" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "mobId" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "MobKillOnSession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Stat_name_key" ON "Stat"("name");

-- AddForeignKey
ALTER TABLE "StatOnUser" ADD CONSTRAINT "StatOnUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StatOnUser" ADD CONSTRAINT "StatOnUser_statId_fkey" FOREIGN KEY ("statId") REFERENCES "Stat"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SkillOnSession" ADD CONSTRAINT "SkillOnSession_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SkillOnSession" ADD CONSTRAINT "SkillOnSession_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RuneOnSession" ADD CONSTRAINT "RuneOnSession_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RuneOnSession" ADD CONSTRAINT "RuneOnSession_runeId_fkey" FOREIGN KEY ("runeId") REFERENCES "Rune"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mob" ADD CONSTRAINT "Mob_mapId_fkey" FOREIGN KEY ("mapId") REFERENCES "Map"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MobKillOnSession" ADD CONSTRAINT "MobKillOnSession_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MobKillOnSession" ADD CONSTRAINT "MobKillOnSession_mobId_fkey" FOREIGN KEY ("mobId") REFERENCES "Mob"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
