-- AlterTable
ALTER TABLE "Achievement" ALTER COLUMN "tokenId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "SkillKillOnSession" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "skillType" "SkillType" NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "SkillKillOnSession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SkillKillOnSession_sessionId_skillType_key" ON "SkillKillOnSession"("sessionId", "skillType");

-- AddForeignKey
ALTER TABLE "SkillKillOnSession" ADD CONSTRAINT "SkillKillOnSession_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;
