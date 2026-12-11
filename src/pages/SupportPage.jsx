import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { rise } from '../utils/format';

export default function SupportPage({ onHome }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <motion.section {...rise} className="mx-auto max-w-xl">
      <button type="button" onClick={onHome} className="ghost mb-4 inline-flex items-center gap-2 text-sm">
        <ArrowLeft size={16} aria-hidden="true" /> Вернуться на главную
      </button>
      <div className="glass p-6 sm:p-8">
        <h1 className="text-2xl font-black">Запрос в техподдержку</h1>
        <p className="caption mt-2">Демо-форма. Введённые данные остаются на этой странице.</p>
        <form className="mt-6 space-y-4" onChange={() => setSubmitted(false)} onSubmit={event => {
          event.preventDefault();
          setSubmitted(true);
        }}>
          <label className="block text-sm font-semibold">Имя
            <input name="name" autoComplete="name" required className="ghost mt-2 block w-full" />
          </label>
          <label className="block text-sm font-semibold">E-Mail
            <input name="email" type="email" autoComplete="email" required className="ghost mt-2 block w-full" />
          </label>
          <label className="block text-sm font-semibold">Сообщение
            <textarea name="message" rows={5} required className="ghost mt-2 block w-full resize-y" />
          </label>
          <button type="submit" className="cta w-full">Отправить</button>
          {submitted && <div role="status" className="rounded-xl border border-emerald-300/20 bg-emerald-300/10 p-3 text-sm text-emerald-100">
            <p className="mb-1 text-xs">Предпросмотр уведомления</p>
            <p>Ваш запрос отправлен. Мы ответим на вашу почту</p>
          </div>}
        </form>
      </div>
    </motion.section>
  );
}
