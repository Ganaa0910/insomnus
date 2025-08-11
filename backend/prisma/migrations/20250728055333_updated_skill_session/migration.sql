/*
  Warnings:

  - The values [ELEMENTAL,UTILITY,CONSUMABLE] on the enum `SkillType` will be removed. If these variants are still used in the database, this will fail.

*/
-- CreateEnum
CREATE TYPE "QuestType" AS ENUM ('DAILY', 'WEEKLY');

-- AlterEnum
BEGIN;
CREATE TYPE "SkillType_new" AS ENUM ('FIRE', 'ICE', 'LIGHTNING', 'LIGHT', 'BASIC');
ALTER TABLE "Skill" ALTER COLUMN "type" TYPE "SkillType_new" USING ("type"::text::"SkillType_new");
ALTER TYPE "SkillType" RENAME TO "SkillType_old";
ALTER TYPE "SkillType_new" RENAME TO "SkillType";
DROP TYPE "SkillType_old";
COMMIT;

-- CreateTable
CREATE TABLE "Quest" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "type" "QuestType" NOT NULL,
    "objective" TEXT NOT NULL,
    "target" INTEGER NOT NULL,
    "reward" JSONB NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Quest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "QuestOnUser" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "questId" TEXT NOT NULL,
    "progress" INTEGER NOT NULL DEFAULT 0,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "QuestOnUser_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "QuestOnUser" ADD CONSTRAINT "QuestOnUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuestOnUser" ADD CONSTRAINT "QuestOnUser_questId_fkey" FOREIGN KEY ("questId") REFERENCES "Quest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
