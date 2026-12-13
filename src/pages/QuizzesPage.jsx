import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock3 } from 'lucide-react';
import { QUESTIONS } from '../data';
import { claimQuizReward, getMe } from '../utils/api';
import { getToken } from '../utils/profile';
import { dayKey, remainingTime, rise } from '../utils/format';

const REWARD = 2;
const REQUIRED_CORRECT = 4;

async function claimDailyReward(date, accountId, reward, onRewardClaimed, onSessionExpired) {
  const receipt = 'bsite-quiz-reward:' + accountId;
  let token;

  try {
    token = getToken();
    if (!token) return { error: 'Войдите в аккаунт, чтобы получить награду.' };
    if (localStorage.getItem(receipt) === date) return { alreadyClaimed: true };

    const result = await claimQuizReward(token, reward);
    if (getToken() !== token) return {};
    try {
      localStorage.setItem(receipt, date);
    } catch {
      // Сервер уже подтвердил начисление. Текущий сеанс запомнит ответ.
    }

    let total = result.newTokens ?? result.tokens ?? result.user?.tokens;
    if (total == null) {
      try {
        const updated = await getMe(token);
        const account = updated.user ?? updated;
        total = account.tokens ?? account.token_balance;
      } catch (failure) {
        if (failure.status === 401) throw failure;
      }
    }
    if (getToken() === token && total != null) onRewardClaimed(total);
    return { claimed: true, balanceKnown: total != null };
  } catch (failure) {
    if (failure.status === 401 && token && getToken() === token) onSessionExpired();
    return { error: failure.name === 'TimeoutError'
      ? 'Сервер долго отвечает. Проверьте баланс жетонов в профиле.'
      : failure.message || 'Не удалось подтвердить начисление.' };
  }
}

export default function QuizzesPage({ quiz, onAnswer, onNext, onNewDay, accountId, claims, onRewardClaimed, onSessionExpired }) {
  const observedClaim = useRef(null);
  const [claimState, setClaimState] = useState(null);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = dayKey(new Date(now));
  useEffect(() => {
    if (today !== quiz.date) onNewDay(today);
  }, [today, quiz.date, onNewDay]);

  const deadline = new Date(now);
  deadline.setHours(24, 0, 0, 0);
  const progress = quiz.answers.length;
  const questionId = quiz.ids[progress];
  const question = QUESTIONS[questionId];
  const selected = quiz.selected;
  const complete = progress === quiz.ids.length;
  const correctAnswers = quiz.answers.filter(Boolean).length;
  const score = correctAnswers + Number(!complete && selected === question.correct);
  const reward = complete && quiz.ids.length === 5 && correctAnswers >= REQUIRED_CORRECT ? REWARD : 0;

  useEffect(() => {
    if (!reward || quiz.date !== today || observedClaim.current === quiz.date) return;
    observedClaim.current = quiz.date;

    // Обещание хранится на уровне аккаунта и переживает смену вкладки.
    let request = claims.current.get(quiz.date);
    if (!request) {
      request = claimDailyReward(quiz.date, accountId, reward, onRewardClaimed, onSessionExpired);
      claims.current.set(quiz.date, request);
    }
    request.then(state => setClaimState({ ...state, date: quiz.date }));
  }, [reward, quiz.date, today, accountId, claims, onRewardClaimed, onSessionExpired]);

  const claim = claimState?.date === quiz.date ? claimState : null;
  let rewardMessage = 'Начисляем жетоны…';
  if (!reward) rewardMessage = 'Награда за опрос не получена';
  else if (claim?.error) rewardMessage = claim.error;
  else if (claim?.alreadyClaimed) rewardMessage = 'Награда за сегодня уже получена';
  else if (claim?.claimed) rewardMessage = claim.balanceKnown
    ? 'Начислено ' + reward + ' жетона'
    : 'Награда начислена. Обновите профиль, чтобы проверить баланс.';

  return <motion.div {...rise} className="max-w-3xl mx-auto">
    <section className="glass p-6 mb-5">
      <h1 className="text-3xl font-black">Ежедневные опросы</h1>
      <p className="caption mt-4 flex items-center gap-2">
        <Clock3 size={17} /> Новые вопросы через <strong className="tabular-nums text-white">{remainingTime(deadline, now)}</strong>
      </p>
      <p className="caption mt-3">{REWARD} жетона за {REQUIRED_CORRECT} или 5 правильных ответов. Итог доступен после завершения опроса.</p>
      <progress className="mt-5 w-full accent-emerald-300" value={progress} max={quiz.ids.length} aria-label="Прогресс опроса" />
      <p className="caption mt-2">{progress} из {quiz.ids.length} · верных ответов: {score}</p>
    </section>
    {complete ? <section className="glass p-8 text-center">
      <CheckCircle2 size={42} className="mx-auto text-token" />
      <h2 className="mt-4 text-2xl font-black">Опрос завершён</h2>
      <p className="caption mt-2">Правильных ответов: {score} из {quiz.ids.length}.</p>
      <p role={claim?.error ? 'alert' : 'status'} className="mt-3 font-semibold">{rewardMessage}</p>
    </section> : <motion.section key={questionId} {...rise} className="glass p-6">
      <p className="caption">Вопрос {progress + 1} из {quiz.ids.length}</p>
      <h2 className="font-bold text-xl mt-3 mb-5">{question.question}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {question.options.map((option, index) => <button key={option} disabled={selected !== null}
          className={`ghost text-left quiz-answer ${selected === null ? '' : index === question.correct ? 'quiz-correct' : index === selected ? 'quiz-wrong' : ''}`}
          onClick={() => onAnswer(quiz.date, questionId, index)}>{option}</button>)}
      </div>
      {selected !== null && <div className="flex items-center flex-wrap justify-between gap-3 mt-5">
        <p role="status">{selected === question.correct ? 'Верно!' : `Правильный ответ: ${question.options[question.correct]}`}</p>
        <button className="cta" onClick={() => onNext(quiz.date, questionId)}>
          {progress + 1 === quiz.ids.length ? 'Завершить' : 'Следующий вопрос'}
        </button>
      </div>}
    </motion.section>}
  </motion.div>;
}
