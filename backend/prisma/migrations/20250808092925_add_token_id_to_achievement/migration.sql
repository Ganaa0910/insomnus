/*
  Warnings:

  - A unique constraint covering the columns `[tokenId]` on the table `Achievement` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `tokenId` to the `Achievement` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Achievement" ADD COLUMN     "tokenId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Achievement_tokenId_key" ON "Achievement"("tokenId");
