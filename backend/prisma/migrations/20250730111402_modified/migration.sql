/*
  Warnings:

  - You are about to drop the column `damageDealt` on the `Session` table. All the data in the column will be lost.
  - You are about to drop the column `totalKillPoints` on the `Session` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Session" DROP COLUMN "damageDealt",
DROP COLUMN "totalKillPoints";

-- AlterTable
ALTER TABLE "UserSummary" ALTER COLUMN "totalRuns" SET DEFAULT 0,
ALTER COLUMN "totalGoldEarned" SET DEFAULT 0,
ALTER COLUMN "totalKillPoints" SET DEFAULT 0,
ALTER COLUMN "maxSkillLevel" SET DEFAULT 0,
ALTER COLUMN "averageSurvival" SET DEFAULT 0,
ALTER COLUMN "longestSurvival" SET DEFAULT 0;
