/*
  Warnings:

  - A unique constraint covering the columns `[userId,statId]` on the table `StatOnUser` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "StatOnUser_userId_statId_key" ON "StatOnUser"("userId", "statId");
