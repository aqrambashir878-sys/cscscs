import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock3 } from 'lucide-react';
import { QUESTIONS } from '../data';
import { dayKey, remainingTime, rise } from '../utils/format';

export default function QuizzesPage({ quiz, onAnswer, onNext, onNewDay }) {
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
  const score = quiz.answers.filter(Boolean).length + Number(!complete && selected === question.correct);

  return <motion.div {...rise} className="max-w-3xl mx-auto">
    <section className="glass p-6 mb-5">
      <h1 className="text-3xl font-black">Ежедневные опросы</h1>
      <p className="caption mt-4 flex items-center gap-2">
        <Clock3 size={17} /> Новые вопросы через <strong className="tabular-nums text-white">{remainingTime(deadline, now)}</strong>
      </p>
      <progress className="mt-5 w-full accent-emerald-300" value={progress} max={quiz.ids.length} aria-label="Прогресс опроса" />
      <p className="caption mt-2">{progress} из {quiz.ids.length} · {score} Tokens сегодня</p>
    </section>
    {complete ? <section className="glass p-8 text-center">
      <CheckCircle2 size={42} className="mx-auto text-token" />
      <h2 className="mt-4 text-2xl font-black">Опрос завершён</h2>
      <p className="caption mt-2">Правильных ответов: {score} из {quiz.ids.length}.</p>
    </section> : <motion.section key={questionId} {...rise} className="glass p-6">
      <p className="caption">Вопрос {progress + 1} из {quiz.ids.length}</p>
      <h2 className="font-bold text-xl mt-3 mb-5">{question.question}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {question.options.map((option, index) => <button key={option} disabled={selected !== null}
          className={`ghost text-left quiz-answer ${selected === null ? '' : index === question.correct ? 'quiz-correct' : index === selected ? 'quiz-wrong' : ''}`}
          onClick={() => onAnswer(quiz.date, questionId, index)}>{option}</button>)}
      </div>
      {selected !== null && <div className="flex items-center flex-wrap justify-between gap-3 mt-5">
        <p role="status">{selected === question.correct ? 'Верно! +1 Token' : `Правильный ответ: ${question.options[question.correct]}`}</p>
        <button className="cta" onClick={() => onNext(quiz.date, questionId)}>
          {progress + 1 === quiz.ids.length ? 'Завершить' : 'Следующий вопрос'}
        </button>
      </div>}
    </motion.section>}
  </motion.div>;
}
