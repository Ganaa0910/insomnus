-- DropForeignKey
ALTER TABLE "AchievementOnUser" DROP CONSTRAINT "AchievementOnUser_achievementId_fkey";

-- DropForeignKey
ALTER TABLE "AchievementOnUser" DROP CONSTRAINT "AchievementOnUser_userId_fkey";

-- DropForeignKey
ALTER TABLE "Checkpoint" DROP CONSTRAINT "Checkpoint_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "Mob" DROP CONSTRAINT "Mob_mapId_fkey";

-- DropForeignKey
ALTER TABLE "MobKillOnSession" DROP CONSTRAINT "MobKillOnSession_mobId_fkey";

-- DropForeignKey
ALTER TABLE "MobKillOnSession" DROP CONSTRAINT "MobKillOnSession_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "Portal" DROP CONSTRAINT "Portal_sourceMapId_fkey";

-- DropForeignKey
ALTER TABLE "Portal" DROP CONSTRAINT "Portal_targetMapId_fkey";

-- DropForeignKey
ALTER TABLE "QuestOnUser" DROP CONSTRAINT "QuestOnUser_questId_fkey";

-- DropForeignKey
ALTER TABLE "QuestOnUser" DROP CONSTRAINT "QuestOnUser_userId_fkey";

-- DropForeignKey
ALTER TABLE "RuneOnSession" DROP CONSTRAINT "RuneOnSession_runeId_fkey";

-- DropForeignKey
ALTER TABLE "RuneOnSession" DROP CONSTRAINT "RuneOnSession_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "Score" DROP CONSTRAINT "Score_mapId_fkey";

-- DropForeignKey
ALTER TABLE "Score" DROP CONSTRAINT "Score_userId_fkey";

-- DropForeignKey
ALTER TABLE "Session" DROP CONSTRAINT "Session_mapId_fkey";

-- DropForeignKey
ALTER TABLE "Session" DROP CONSTRAINT "Session_userId_fkey";

-- DropForeignKey
ALTER TABLE "SkillOnSession" DROP CONSTRAINT "SkillOnSession_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "SkillOnSession" DROP CONSTRAINT "SkillOnSession_skillId_fkey";

-- DropForeignKey
ALTER TABLE "StatOnUser" DROP CONSTRAINT "StatOnUser_statId_fkey";

-- DropForeignKey
ALTER TABLE "StatOnUser" DROP CONSTRAINT "StatOnUser_userId_fkey";

-- DropForeignKey
ALTER TABLE "SuspicionFlag" DROP CONSTRAINT "SuspicionFlag_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "UserSummary" DROP CONSTRAINT "UserSummary_userId_fkey";

-- AddForeignKey
ALTER TABLE "AchievementOnUser" ADD CONSTRAINT "AchievementOnUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AchievementOnUser" ADD CONSTRAINT "AchievementOnUser_achievementId_fkey" FOREIGN KEY ("achievementId") REFERENCES "Achievement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuestOnUser" ADD CONSTRAINT "QuestOnUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuestOnUser" ADD CONSTRAINT "QuestOnUser_questId_fkey" FOREIGN KEY ("questId") REFERENCES "Quest"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_mapId_fkey" FOREIGN KEY ("mapId") REFERENCES "Map"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Checkpoint" ADD CONSTRAINT "Checkpoint_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SuspicionFlag" ADD CONSTRAINT "SuspicionFlag_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StatOnUser" ADD CONSTRAINT "StatOnUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StatOnUser" ADD CONSTRAINT "StatOnUser_statId_fkey" FOREIGN KEY ("statId") REFERENCES "Stat"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SkillOnSession" ADD CONSTRAINT "SkillOnSession_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SkillOnSession" ADD CONSTRAINT "SkillOnSession_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RuneOnSession" ADD CONSTRAINT "RuneOnSession_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RuneOnSession" ADD CONSTRAINT "RuneOnSession_runeId_fkey" FOREIGN KEY ("runeId") REFERENCES "Rune"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Portal" ADD CONSTRAINT "Portal_sourceMapId_fkey" FOREIGN KEY ("sourceMapId") REFERENCES "Map"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Portal" ADD CONSTRAINT "Portal_targetMapId_fkey" FOREIGN KEY ("targetMapId") REFERENCES "Map"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Score" ADD CONSTRAINT "Score_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Score" ADD CONSTRAINT "Score_mapId_fkey" FOREIGN KEY ("mapId") REFERENCES "Map"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mob" ADD CONSTRAINT "Mob_mapId_fkey" FOREIGN KEY ("mapId") REFERENCES "Map"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MobKillOnSession" ADD CONSTRAINT "MobKillOnSession_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MobKillOnSession" ADD CONSTRAINT "MobKillOnSession_mobId_fkey" FOREIGN KEY ("mobId") REFERENCES "Mob"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserSummary" ADD CONSTRAINT "UserSummary_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
