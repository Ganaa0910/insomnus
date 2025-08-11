/*
  Warnings:

  - Added the required column `target` to the `Achievement` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Achievement" ADD COLUMN     "target" INTEGER NOT NULL;
