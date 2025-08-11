/*
|--------------------------------------------------------------------------
| routers file
|--------------------------------------------------------------------------
|
| The routers file is used for defining the HTTP routers.
|
*/
import router from '@adonisjs/core/services/router'
import AuthMiddleware from '#middleware/auth_middleware'
import PlayerOwnershipMiddleware from '#middleware/player_ownership_middleware'

const AuthController = () => import('#controllers/auth_controller')
const UsersController = () => import('#controllers/users_controller')
const MapsController = () => import('#controllers/maps_controller')
// const PortalsController = () => import('#controllers/portals_controller')
const ScoresController = () => import('#controllers/scores_controller')
const ProfileController = () => import('#controllers/profile_controller')
const SessionController = () => import('#controllers/session_controller')
const QuestController = () => import('#controllers/quest_controller')
const AchievementController = () => import('#controllers/achievement_controller')
const StatsController = () => import('#controllers/stats_controller')
const NftController = () => import('#controllers/nft_controller')

//Public routes
router
  .group(() => {
    router.get('/nft/data/:id', [NftController, 'metadata'])
    router.post('/auth/connect', [AuthController, 'connect'])
    router.resource('users', UsersController).only(['index', 'show'])
    router.get('maps', [MapsController, 'index'])
    router.get('maps/:id', [MapsController, 'show'])
    router.get('quests', [QuestController, 'index'])
    router.get('quests/:id', [QuestController, 'show'])
    router.get('achievements/', [AchievementController, 'index'])
    router.get('achievements/:id', [AchievementController, 'show'])
    // router.get('scores/global', [ScoresController, 'global'])
    // router.get('leaderboard/map/:mapId', [ScoresController, 'byMap'])
    // router.post('scores', [ScoresController, 'store'])
  })
  .prefix('/api')

//Scores ROUTES
router
  .group(() => {
    // router.post('scores', [ScoresController, 'store'])
    router.get('scores/global', [ScoresController, 'global'])
    router.get('leaderboard/map/:mapId', [ScoresController, 'byMap'])
    router.get('scores/user/:userId/stats', [ScoresController, 'userStats'])
  })
  .prefix('/api')

//Authenticated Routes
router
  .group(() => {
    // // Current user routes
    router.get('/me', [ProfileController, 'me'])
    router.get('/profile', [ProfileController, 'profile'])
    router.put('/profile/update', [ProfileController, 'updateProfile'])
    router.get('/my/achievements', [ProfileController, 'myAchievements'])
    router.get('/my/skills', [ProfileController, 'mySkills'])
    router.get('/my/scores', [ProfileController, 'myScores'])
    router.get('/my/upgrades', [ProfileController, 'myStats'])
    router.get('/my/statistic', [ProfileController, 'mySummary'])

    //Stats end points
    router.post('user/upgrade/', [StatsController, 'upgrade'])
    router.get('stats/bonuses/', [StatsController, 'bonuses'])

    // User routes by ID (admin/public access)
    router.get('users/:id/achievements', [UsersController, 'achievements'])
    router.get('users/:id/skills', [UsersController, 'skills'])
    // router.get('users/:id/runes', [UsersController, 'runes'])
    router.get('users/:id/scores', [UsersController, 'scores'])

    // Portal routes
    //   router.post('portals/spawn', [PortalsController, 'spawn'])
    //   router.post('portals/travel', [PortalsController, 'travel'])

    //Track progress section
    router.get('/my/achievements/progress', [AchievementController, 'progressIndex'])
    router.post('/achievements/:id/increment', [AchievementController, 'incrementProgress'])
    router.post('/achievements/:id/check', [AchievementController, 'checkProgress'])
    router.get('/my/achievements/incompleted', [AchievementController, 'checkIncomplete'])

    router.post('/quests/:id/complete', [QuestController, 'complete'])
  })
  .prefix('/api')
  .middleware(new AuthMiddleware().handle)
  .middleware(new PlayerOwnershipMiddleware().handle)

//Session Routes
router
  .group(() => {
    router.post('/session', [SessionController, 'start'])
    router.post('/session/checkpoint', [SessionController, 'checkpoint'])
    router.post('/session/end', [SessionController, 'end'])
  })
  .prefix('/api')
  .middleware(new AuthMiddleware().handle)
  .middleware(new PlayerOwnershipMiddleware().handle)
