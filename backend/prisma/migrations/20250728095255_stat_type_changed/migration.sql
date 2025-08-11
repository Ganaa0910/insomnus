/*
  Warnings:

  - The values [DASH] on the enum `StatType` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `maxStars` on the `Skill` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "StatType_new" AS ENUM ('MAX_HEALTH', 'MOVESPEED', 'COOLDOWN_REDUCTION', 'DAMAGE_BOOST', 'ATTACK_RANGE', 'PICKUP_RADIUS', 'HP_REGEN');
ALTER TABLE "Stat" ALTER COLUMN "type" TYPE "StatType_new" USING ("type"::text::"StatType_new");
ALTER TYPE "StatType" RENAME TO "StatType_old";
ALTER TYPE "StatType_new" RENAME TO "StatType";
DROP TYPE "StatType_old";
COMMIT;

-- AlterTable
ALTER TABLE "Skill" DROP COLUMN "maxStars",
ADD COLUMN     "maxStats" INTEGER NOT NULL DEFAULT 10;
