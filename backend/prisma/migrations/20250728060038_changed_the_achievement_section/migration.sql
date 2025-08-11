/*
  Warnings:

  - Added the required column `tier` to the `Achievement` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Achievement" ADD COLUMN     "category" TEXT,
ADD COLUMN     "groupId" TEXT,
ADD COLUMN     "tier" INTEGER NOT NULL;
