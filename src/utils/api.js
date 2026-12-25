import { pendingKey, clearPending } from './idempotency.js';
import { getToken } from './profile.js';

const API_BASE = 'http://54.92.205.74:3001';

function accountScope(token) {
  try { return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).id; } catch { return 'session'; }
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, { method = 'GET', body, token, signal, allowNoContent = false, allowArray = false } = {}) {
  const headers = { Accept: 'application/json' };
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const guarded = method === 'POST' && ['cases/open', 'inventory/sell', 'inventory/sell-all'].includes(path);
  const scope = guarded ? JSON.stringify([accountScope(token), path, body]) : null;
  if (guarded) headers['Idempotency-Key'] = pendingKey(scope);
  let response;
  try {
    response = await fetch(`${API_BASE}/api/${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store',
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiError('Не удалось связаться с сервером. Попробуйте ещё раз.');
  }

  if (allowNoContent && response.status === 204) { if (guarded) clearPending(scope); return {}; }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (guarded && response.status >= 400 && response.status < 500) clearPending(scope);
    const message = data?.message || data?.error;
    throw new ApiError(
      typeof message === 'string'
        ? message
        : `Сервер вернул ошибку (${response.status}).`,
      response.status,
    );
  }
  if (!data || typeof data !== 'object' || (!allowArray && Array.isArray(data))) {
    throw new ApiError('Сервер вернул ответ в неожиданном формате.');
  }
  if (guarded) clearPending(scope);
  return data;
}

async function authenticate(path, username, password) {
  const session = await request(path, {
    method: 'POST',
    body: { username, password },
    signal: AbortSignal.timeout(15000),
  }).catch(error => {
    if (error.name === 'TimeoutError') throw new ApiError('Сервер долго отвечает. Попробуйте ещё раз.');
    throw error;
  });
  if (typeof session.token !== 'string' || !session.token.trim()) {
    throw new ApiError('Сервер не вернул токен входа.');
  }
  return session;
}

export function register(username, password) {
  return authenticate('register', username, password);
}

export function login(username, password) {
  return authenticate('login', username, password);
}

export function getMe(token, signal = AbortSignal.timeout(15000)) {
  return request('me', { token, signal });
}

export async function openCase(caseId, token, count = 1) {
  if (!Number.isInteger(count) || count < 1 || count > 10) {
    throw new ApiError('Количество кейсов должно быть целым числом от 1 до 10.');
  }
  try {
    return await request('cases/open', {
      method: 'POST',
      body: { caseId, count },
      token,
      signal: AbortSignal.timeout(15000),
    });
  } catch (error) {
    if (error.name === 'TimeoutError' || (error instanceof ApiError && error.status == null)) {
      throw new ApiError('Результат открытия неизвестен. Обновите профиль перед повторной попыткой.');
    }
    throw error;
  }
}

async function sellInventory(path, token, body) {
  if (!token) throw new ApiError('Войдите в аккаунт, чтобы продать скины.', 401);
  try {
    return await request(path, {
      method: 'POST',
      token,
      body,
      signal: AbortSignal.timeout(15000),
      allowNoContent: true,
    });
  } catch (error) {
    if (error.name === 'TimeoutError' || (error instanceof ApiError && error.status == null)) {
      throw new ApiError('Не удалось подтвердить продажу. Проверьте коллекцию перед повторной попыткой.');
    }
    throw error;
  }
}

export function sellSkin(token, inventoryId) {
  return sellInventory('inventory/sell', token, { inventoryId });
}

export function sellAllSkins(token) {
  return sellInventory('inventory/sell-all', token);
}

export async function getHistory(token, signal = AbortSignal.timeout(15000)) {
  const data = await request('profile/history', { token, signal, allowArray: true });
  if (!Array.isArray(data)) throw new ApiError('Сервер не вернул историю дропов.');
  return data;
}

export function saveTradeUrl(token, url) {
  return request('profile/trade-url', {
    method: 'POST',
    token,
    body: { tradeUrl: url },
    signal: AbortSignal.timeout(15000),
    allowNoContent: true,
  });
}

export function getDailyQuiz(token, signal) {
  return request('quizzes/daily', { token, signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(15000)]) : AbortSignal.timeout(15000) });
}
export function claimQuizReward(token, date, answers) {
  return request('quizzes/reward', { method: 'POST', token, body: { date, answers }, signal: AbortSignal.timeout(15000) });
}

export async function getOnline(signal = AbortSignal.timeout(15000)) {
  const data = await request('online', { signal });
  const online = Number(data.online);
  if (data.online == null || data.online === '' || !Number.isInteger(online) || online < 0) {
    throw new ApiError('Сервер вернул некорректное число пользователей онлайн.');
  }
  return online;
}

export async function getDropsFeed(signal = AbortSignal.timeout(15000)) {
  const feed = await request('drops/feed', { signal, allowArray: true });
  if (!Array.isArray(feed)) throw new ApiError('Сервер вернул ленту в неожиданном формате.');
  return feed;
}

export function getUser(id, signal = AbortSignal.timeout(15000)) {
  if (id == null || String(id).trim() === '') {
    throw new ApiError('Не указан идентификатор игрока.');
  }
  return request(`users/${encodeURIComponent(String(id))}`, { signal });
}
