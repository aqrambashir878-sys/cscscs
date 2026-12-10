import { randomInt } from 'node:crypto';
import { CASES } from '../src/data.js';

class InsufficientBalance extends Error {}

function drawSkin(skins) {
  // chance в каталоге обозначает редкость. Вес выпадения равен 1 / chance.
  const weights = skins.map(skin => Math.round(1_000_000_000 / skin.chance));
  let roll = randomInt(weights.reduce((total, weight) => total + weight, 0));
  return skins.find((_, index) => (roll -= weights[index]) < 0);
}

// Регистрация в существующем Fastify: await app.register(caseOpening, { prisma, authenticate }).
// По умолчанию User.balance — баланс демо-BC, а Skin.id совпадает с ID в каталоге.
// Для другой схемы можно передать balanceField и resolveSkinId(tx, catalogSkin).
export default async function caseOpening(app, {
  prisma,
  authenticate,
  balanceField = 'balance',
  resolveSkinId = (_tx, skin) => skin.id,
} = {}) {
  if (typeof prisma?.$transaction !== 'function' || typeof authenticate !== 'function') {
    throw new TypeError('Для маршрута нужны Prisma и существующий Fastify-хук авторизации.');
  }

  app.post('/api/cases/open', {
    preHandler: authenticate,
    schema: {
      body: {
        type: 'object',
        required: ['caseId'],
        additionalProperties: false,
        properties: { caseId: { type: 'string', minLength: 1, maxLength: 64 } },
      },
    },
  }, async (request, reply) => {
    const userId = request.user?.id ?? request.user?.sub;
    if (userId == null) return reply.code(401).send({ message: 'Войдите в аккаунт.' });

    const caseData = CASES.find(item => item.id === request.body.caseId);
    if (!caseData) return reply.code(404).send({ message: 'Кейс не найден.' });

    try {
      return await prisma.$transaction(async tx => {
        // Условие в UPDATE защищает от двойного расходования при параллельных запросах.
        const debit = await tx.user.updateMany({
          where: { id: userId, [balanceField]: { gte: caseData.price } },
          data: { [balanceField]: { decrement: caseData.price } },
        });
        if (debit.count !== 1) throw new InsufficientBalance();

        const result = drawSkin(caseData.skins);
        const skinId = await resolveSkinId(tx, result);
        const entry = await tx.inventory.create({
          data: { userId, skinId },
          include: { skin: true },
        });
        const user = await tx.user.findUniqueOrThrow({
          where: { id: userId },
          select: { [balanceField]: true },
        });

        const skin = { ...entry.skin, ...result, id: entry.skin.id };
        return { skin, balance: user[balanceField], inventoryItem: { id: entry.id, skin } };
      });
    } catch (error) {
      if (error instanceof InsufficientBalance) {
        return reply.code(400).send({ message: 'Недостаточно BC для открытия кейса.' });
      }
      throw error;
    }
  });
}
