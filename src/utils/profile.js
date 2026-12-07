import { QUESTIONS, SKINS } from '../data.js';
import { dayKey } from './format.js';
import { pickQuestions } from './random.js';
import { readStorage } from './storage.js';

export const PROFILE_KEY = 'bsite-profile-v2';

export function newQuiz(date = dayKey()) {
  return { date, ids: pickQuestions(QUESTIONS.map((_, index) => index), 5), answers: [], selected: null };
}

export function loadProfile() {
  const saved = readStorage(PROFILE_KEY, null);
  const oldQuiz = readStorage('bsite-quiz-v1', null);
  let quiz = saved?.quiz;
  if (!quiz) {
    quiz = newQuiz();
    // Продолжение ранее начатого опроса сохраняет прежний набор вопросов.
    if (oldQuiz?.date === quiz.date && Array.isArray(oldQuiz.answers) && oldQuiz.answers.length > 0) {
      quiz = { ...quiz, ids: [0, 1, 2, 3, 4], answers: oldQuiz.answers.slice(0, 5) };
    }
  }
  return {
    name: 'Kovak',
    bc: 10000,
    tokens: Math.max(0, Number(readStorage('bsite-tokens-v1', 0)) || 0),
    favorites: [],
    collection: [],
    opened: {},
    gifts: 0,
    welcome: null,
    promoUsed: false,
    level: 1,
    event: { deadline: Date.now() + 86400000, joined: false, won: false, claimed: false },
    ...saved,
    quiz: quiz.date === dayKey() ? quiz : newQuiz(),
    collection: (saved?.collection ?? []).map(item => typeof item === 'number' ? SKINS[item]?.id : item)
      .filter(id => SKINS.some(skin => skin.id === id)),
  };
}
