# API Contract (read-only, не редактировать)

Base URL: http://54.92.205.74:3001

POST /api/register { username, password } -> { token, user: { id, username, bc } }
POST /api/login { username, password } -> { token, user }
GET /api/me (Bearer) -> { id, username, bc, tokens, tradeUrl, bestDropId, favoriteCase, inventory: [{ id, skin: {...} }] }
POST /api/cases/open { caseId } -> { skin, balance, newBalance, tokensEarned }
POST /api/duels/create { caseId, count } -> { userDrops, botDrops, userScore, botScore, userWon, newBalance }
POST /api/inventory/sell { inventoryId } -> { newBalance, soldValue }
POST /api/inventory/sell-all -> { newBalance, totalSold }
POST /api/quizzes/reward { tokens } -> { newTokens }
GET /api/profile/history -> [{ id, skin, caseId, source, value, createdAt }]
GET /api/drops/feed -> [{ id, username, userId, skin, source, caseId, createdAt }]
GET /api/online -> { online }
GET /api/users/:id -> { id, username, createdAt, bestDropId, favoriteCase, inventory }
POST /api/profile/trade-url { tradeUrl }