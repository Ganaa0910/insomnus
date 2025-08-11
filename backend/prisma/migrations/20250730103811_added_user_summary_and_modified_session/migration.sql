-- CreateTable
CREATE TABLE "UserSummary" (
    "userId" TEXT NOT NULL,
    "totalRuns" INTEGER NOT NULL,
    "totalGoldEarned" INTEGER NOT NULL,
    "totalKillPoints" INTEGER NOT NULL,
    "maxSkillLevel" INTEGER NOT NULL,
    "averageSurvival" INTEGER NOT NULL,
    "longestSurvival" INTEGER NOT NULL,

    CONSTRAINT "UserSummary_pkey" PRIMARY KEY ("userId")
);

-- AddForeignKey
ALTER TABLE "UserSummary" ADD CONSTRAINT "UserSummary_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
