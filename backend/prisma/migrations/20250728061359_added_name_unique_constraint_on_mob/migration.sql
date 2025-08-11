/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `Mob` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Mob" ADD COLUMN     "combatStats" JSONB;

-- CreateIndex
CREATE UNIQUE INDEX "Mob_name_key" ON "Mob"("name");
