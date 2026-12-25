import { useEffect, useState } from 'react';
import { getDailyQuiz, claimQuizReward } from '../utils/api';
import { getToken } from '../utils/profile';

export default function QuizzesPage({ onRewardClaimed, onSessionExpired }) {
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setError('');
    getDailyQuiz(getToken(), controller.signal).then(data => { setQuiz(data); setAnswers([]); setSelected(null); }).catch(failure => {
      if (controller.signal.aborted) return;
      if (failure.status === 401) onSessionExpired(); else setError(failure.message);
    });
    return () => controller.abort();
  }, [attempt, onSessionExpired]);
  async function advance() {
    if (busy || selected == null) return;
    const next = [...answers, selected];
    if (next.length < quiz.questions.length) { setAnswers(next); setSelected(null); return; }
    setBusy(true); setError('');
    try {
      const result = await claimQuizReward(getToken(), quiz.date, next);
      setQuiz(current => ({ ...current, completed: true, score: result.score, reward: result.reward }));
      onRewardClaimed(result.newTokens);
    } catch (failure) { if (failure.status === 401) onSessionExpired(); else setError(failure.message); }
    finally { setBusy(false); }
  }
  const question = quiz?.questions?.[answers.length];
  return <section className="glass p-6 mx-auto max-w-3xl">
    <h1 className="text-2xl font-bold">Ежедневные опросы</h1>
    <p className="caption mt-3">Пять вопросов. Два жетона за четыре правильных ответа. Одна попытка в сутки по UTC.</p>
    {error && <div role="alert" className="case-open-error">{error}<button type="button" className="ghost ml-3" onClick={() => setAttempt(n => n + 1)}>Обновить опрос</button></div>}
    {!quiz ? <p className="caption mt-5" role="status">Загружаем опрос…</p> : quiz.completed ? <div className="mt-6" role="status">
      <h2 className="text-xl font-bold">Опрос завершён</h2><p>Правильных ответов: {quiz.score} из 5.</p><p>Начислено жетонов: {quiz.reward}.</p>
    </div> : question && <div className="mt-6">
      <p className="caption">Вопрос {answers.length + 1} из {quiz.questions.length}</p><h2 className="my-4 text-xl font-bold">{question.question}</h2>
      <div className="grid sm:grid-cols-2 gap-3">{question.options.map((option, index) => <button type="button" key={index} className={`ghost ${selected === index ? 'filter-active' : ''}`} disabled={busy} aria-pressed={selected === index} onClick={() => setSelected(index)}>{option}</button>)}</div>
      <button type="button" className="cta mt-5" disabled={busy || selected == null} onClick={advance}>{busy ? 'Проверяем…' : answers.length === 4 ? 'Завершить' : 'Следующий вопрос'}</button>
    </div>}
  </section>;
}
