/*
  Warnings:

  - You are about to drop the column `finalScore` on the `Session` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Session" DROP COLUMN "finalScore",
ADD COLUMN     "damageDealt" INTEGER,
ADD COLUMN     "experienceGained" INTEGER,
ADD COLUMN     "goldEarned" INTEGER,
ADD COLUMN     "killPoints" INTEGER,
ADD COLUMN     "maxSkillLevel" INTEGER,
ADD COLUMN     "survivalTime" INTEGER;
