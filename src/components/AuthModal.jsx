import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gamepad2, LoaderCircle, Snowflake } from 'lucide-react';
import { login, register } from '../utils/api';
import Modal from './Modal';

const modes = [
  { id: 'login', label: 'Вход', submit: 'Войти', authenticate: login },
  { id: 'register', label: 'Регистрация', submit: 'Создать аккаунт', authenticate: register },
];

export default function AuthModal({ onAuthenticated, onClose }) {
  const [mode, setMode] = useState(modes[0]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (pending || !username.trim() || !password) return;
    setError('');
    setPending(true);
    try {
      const session = await mode.authenticate(username.trim(), password);
      onAuthenticated(session.token);
    } catch (failure) {
      setError(failure.message || 'Не удалось выполнить запрос.');
    } finally {
      setPending(false);
    }
  }

  return (
    <Modal title="Вход и регистрация" onClose={() => { if (!pending) onClose(); }}>
      <Snowflake className="text-cyan-200" size={30} aria-hidden="true" />
      <h2 className="mt-4 text-2xl font-black">Аккаунт B-SITE</h2>

      <div role="group" aria-label="Режим авторизации" className="mt-6 grid grid-cols-2 gap-2">
        {modes.map(option => (
          <button key={option.id} type="button" className={`ghost ${mode === option ? 'filter-active' : ''}`}
            aria-pressed={mode === option} disabled={pending} onClick={() => {
              if (mode === option) return;
              setMode(option);
              setPassword('');
              setError('');
            }}>
            {option.label}
          </button>
        ))}
      </div>

      <form className="mt-5 space-y-4" onSubmit={submit} aria-busy={pending}>
        <div>
          <label className="mb-2 block text-sm font-semibold" htmlFor="auth-username">Никнейм</label>
          <input id="auth-username" name="username" value={username}
            onChange={event => setUsername(event.target.value)} autoComplete="username"
            className="ghost w-full" required disabled={pending} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold" htmlFor="auth-password">Пароль</label>
          <input key={mode.id} id="auth-password" name="password" type="password" value={password}
            onChange={event => setPassword(event.target.value)}
            autoComplete={mode.id === 'login' ? 'current-password' : 'new-password'}
            className="ghost w-full" required disabled={pending} />
        </div>
        <button type="submit" className="cta flex w-full items-center justify-center gap-2"
          disabled={pending || !username.trim() || !password}>
          {pending && <LoaderCircle size={18} className="motion-safe:animate-spin" aria-hidden="true" />}
          {pending ? 'Отправляем запрос…' : mode.submit}
        </button>
        <AnimatePresence>
          {error && <motion.p role="alert" className="text-sm text-rose-300"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{error}</motion.p>}
        </AnimatePresence>
      </form>
      {mode.id === 'login' && (
        <div className="mt-5 border-t border-cyan-100/10 pt-5">
          <button type="button" className="ghost flex w-full flex-wrap items-center justify-center gap-2" disabled>
            <Gamepad2 size={18} aria-hidden="true" />
            <span>Войти через Steam</span>
            <span className="rounded-full bg-sky-300/10 px-2 py-0.5 text-xs text-cyan-100">Скоро</span>
          </button>
        </div>
      )}
    </Modal>
  );
}
