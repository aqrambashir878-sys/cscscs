import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ImageOff, UserRound } from 'lucide-react';
import SkinTile from '../components/SkinTile';
import { getUser } from '../utils/api';
import { normalizeSkin } from '../utils/skin';
import { rise } from '../utils/format';

function parseProfile(data, userId) {
  const account = data.user ?? data.profile ?? data;
  const inventory = account.inventory ?? account.items ?? account.skins ?? [];
  const normalizedInventory = Array.isArray(inventory)
    ? inventory.flatMap(entry => {
      const skin = normalizeSkin(entry?.skin ?? entry);
      return skin ? [{ key: entry?.id ?? skin.id, skin }] : [];
    })
    : [];

  return {
    name: account.username ?? account.name ?? `Игрок ${userId}`,
    createdAt: account.createdAt ?? account.registeredAt ?? account.registrationDate ?? account.created_at ?? null,
    bestDrop: normalizeSkin(account.bestDrop?.skin ?? account.bestDrop)
      ?? normalizeSkin(account.best_drop)
      ?? normalizeSkin(account.bestDropId),
    inventory: normalizedInventory,
  };
}

function formatRegistrationDate(value) {
  if (!value) return 'Дата регистрации не указана';
  const date = new Date(value);
  return Number.isFinite(date.getTime())
    ? `На сайте с ${new Intl.DateTimeFormat('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' }).format(date)}`
    : 'Дата регистрации не указана';
}

export default function PublicProfilePage({ userId, onBack }) {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setProfile(null);
    setError('');

    getUser(userId, AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]))
      .then(data => {
        if (!controller.signal.aborted) setProfile(parseProfile(data, userId));
      })
      .catch(failure => {
        if (controller.signal.aborted) return;
        setError(failure.status === 404 ? 'Игрок не найден' : failure.message || 'Не удалось загрузить профиль.');
      });

    return () => controller.abort();
  }, [userId, retry]);

  return (
    <motion.div {...rise} className="space-y-6">
      <button type="button" className="ghost inline-flex items-center gap-2" onClick={onBack}>
        <ArrowLeft size={17} aria-hidden="true" /> Назад
      </button>

      <AnimatePresence mode="wait">
        {profile ? (
          <motion.div key="profile" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
            <section className="glass flex flex-wrap items-center gap-5 p-6 sm:p-8">
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full border border-cyan-100/15 bg-slate-950/50 text-cyan-100 shadow-ice">
                <UserRound size={34} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Профиль игрока</p>
                <h1 className="mt-1 break-words text-3xl font-black text-white">{profile.name}</h1>
                <p className="mt-2 text-sm text-slate-400">{formatRegistrationDate(profile.createdAt)}</p>
              </div>
            </section>

            <section className="glass p-5 sm:p-6">
              <h2 className="mb-4 text-xl font-bold">Лучший дроп</h2>
              {profile.bestDrop
                ? <div className="max-w-xs"><SkinTile skin={profile.bestDrop} /></div>
                : <p className="text-sm text-slate-400">Лучший дроп не указан.</p>}
            </section>

            <section className="glass p-5 sm:p-6">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-bold">Инвентарь</h2>
                <span className="text-xs tabular-nums text-slate-500">Предметов — {profile.inventory.length}</span>
              </div>
              {profile.inventory.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {profile.inventory.map(({ key, skin }) => <SkinTile key={key} skin={skin} />)}
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 rounded-xl border border-white/5 bg-slate-950/20 px-4 py-10 text-sm text-slate-400">
                  <ImageOff size={17} aria-hidden="true" /> Инвентарь пуст.
                </div>
              )}
            </section>
          </motion.div>
        ) : error ? (
          <motion.section key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 text-center">
            <p role="alert" className={error === 'Игрок не найден' ? 'text-slate-300' : 'text-rose-300'}>{error}</p>
            {error !== 'Игрок не найден' && <button type="button" className="ghost mt-4" onClick={() => setRetry(value => value + 1)}>Повторить запрос</button>}
          </motion.section>
        ) : (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 text-center text-sm text-slate-400" role="status">
            Загружаем профиль…
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
