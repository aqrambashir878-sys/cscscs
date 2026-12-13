import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Diamond, Gem, Gift, ImageOff, UserRound } from 'lucide-react';
import Modal from '../components/Modal';
import DailyBonusModal, { readDailyBonus } from '../components/DailyBonusModal';
import SkinTile from '../components/SkinTile';
import { CASES } from '../data';
import { getHistory, saveTradeUrl } from '../utils/api';
import { fmt, rise } from '../utils/format';
import { normalizeSkin } from '../utils/skin';

const tabs = [
  ['inventory', 'Инвентарь'],
  ['history', 'История'],
  ['stats', 'Статистика'],
];
const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' });
const placeholder = '/assets/skin-placeholder.png';

function dropSkin(entry) {
  return normalizeSkin(entry?.skin)
    ?? normalizeSkin(entry?.skinId)
    ?? normalizeSkin({ id: entry?.skinId, name: entry?.skinName ?? entry?.name, gun: entry?.gun, image: entry?.image });
}

function DropThumb({ image, name }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="grid h-12 w-14 shrink-0 place-items-center rounded-lg border border-sky-200/10 bg-slate-950/40">
      {image && image !== placeholder && !failed
        ? <img src={image} alt={name} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-contain p-1" />
        : <ImageOff size={17} className="text-slate-400" aria-hidden="true" />}
    </div>
  );
}

function DropHistory({ history, loading, error, onRetry }) {
  if (loading) return <p className="glass caption p-5" role="status">Загружаем историю…</p>;
  if (error) return <div className="glass p-5">
    <p role="alert" className="text-sm text-rose-300">{error}</p>
    <button type="button" className="ghost mt-3 text-sm" onClick={onRetry}>Повторить запрос</button>
  </div>;
  if (!history.length) return <p className="glass caption p-5">История дропов пока пуста</p>;

  return (
    <ul className="space-y-2" aria-label="История дропов">
      {history.map((entry, index) => {
        const skin = dropSkin(entry);
        const name = [skin?.gun, skin?.name].filter(Boolean).join(' · ') || 'Предмет';
        const rawSource = entry?.source ?? entry?.sourceType ?? entry?.type ?? '';
        const source = { case: 'Кейс', duel: 'Дуэль' }[String(rawSource).toLowerCase()] ?? (rawSource || '—');
        const rawDate = entry?.createdAt ?? entry?.date ?? entry?.timestamp;
        const date = rawDate != null ? new Date(rawDate) : null;
        const value = entry?.price ?? entry?.value ?? skin?.value;
        return (
          <li key={entry?.id ?? index} className="glass flex flex-wrap items-center justify-between gap-3 p-3">
            <div className="flex items-center gap-3">
              <DropThumb key={skin?.image} image={skin?.image} name={name} />
              <div><p className="text-sm font-bold">{name}</p><p className="caption">{String(source)}</p></div>
            </div>
            <div className="text-right">
              <p className="font-bold">{value != null && Number.isFinite(Number(value)) ? fmt(Number(value)) + ' ₽' : '—'}</p>
              <p className="caption">{date && Number.isFinite(date.getTime()) ? dateFormat.format(date) : '—'}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function isSteamTradeUrl(url) {
  try {
    const link = new URL(url);
    return link.origin === 'https://steamcommunity.com'
      && !link.username && !link.password
      && /^\/tradeoffer\/new\/?$/.test(link.pathname)
      && /^\d+$/.test(link.searchParams.get('partner') ?? '')
      && /^[A-Za-z0-9_-]+$/.test(link.searchParams.get('token') ?? '');
  } catch {
    return false;
  }
}

function ProfileStats({ bestDrop, favoriteCase, tradeUrl, token, onSaved, onSessionExpired }) {
  const [url, setUrl] = useState(tradeUrl);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const request = useRef(false);
  const caseId = typeof favoriteCase === 'object' ? favoriteCase?.id : favoriteCase;
  const caseName = favoriteCase?.name ?? CASES.find(item => item.id === caseId)?.name
    ?? (typeof favoriteCase === 'string' ? favoriteCase : null);

  async function submit(event) {
    event.preventDefault();
    if (request.current) return;
    const value = url.trim();
    if (!isSteamTradeUrl(value)) {
      setNotice({ error: true, text: 'Укажите ссылку на обмен из Steam.' });
      return;
    }
    request.current = true;
    setSaving(true);
    setNotice(null);
    try {
      const result = await saveTradeUrl(token, value);
      onSaved(result.tradeUrl ?? result.user?.tradeUrl ?? value);
      setNotice({ error: false, text: 'Ссылка на обмен сохранена.' });
    } catch (failure) {
      if (failure.status === 401) onSessionExpired();
      else setNotice({ error: true, text: failure.name === 'TimeoutError' ? 'Сервер долго отвечает. Попробуйте ещё раз.' : failure.message });
    } finally {
      request.current = false;
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <section className="glass p-5">
        <h2 className="mb-3 text-lg font-black">Лучший дроп</h2>
        {bestDrop ? <SkinTile skin={bestDrop} /> : <p className="caption">Пока нет данных о лучшем дропе</p>}
      </section>
      <section className="glass p-5">
        <h2 className="mb-3 text-lg font-black">Любимый кейс</h2>
        <p className={caseName ? 'font-semibold' : 'caption'}>{caseName || 'Пока нет любимого кейса'}</p>
      </section>
      <form className="glass p-5 sm:col-span-2" onSubmit={submit} aria-busy={saving}>
        <label className="block font-bold">Trade URL
          <input type="url" required value={url} onChange={event => {
            setUrl(event.target.value);
            setNotice(null);
          }} autoComplete="off" disabled={saving} className="ghost mt-3 block w-full" />
        </label>
        <button type="submit" className="cta mt-4" disabled={saving || !url.trim()}>
          {saving ? 'Сохраняем…' : 'Сохранить ссылку'}
        </button>
        {notice && <p role={notice.error ? 'alert' : 'status'}
          className={notice.error ? 'mt-3 text-sm text-rose-300' : 'mt-3 text-sm text-emerald-200'}>{notice.text}</p>}
      </form>
    </div>
  );
}

export default function ProfilePage({ profile, token, pending, onSell, onTradeUrlSaved, onSessionExpired }) {
  const { id, name, bc, tokens, inventory, bestDropId, favoriteCase, tradeUrl } = profile;
  const [tab, setTab] = useState('inventory');
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [historyError, setHistoryError] = useState('');
  const [historyAttempt, setHistoryAttempt] = useState(0);
  const tabRefs = useRef([]);
  const knownBest = profile.bestDrop ?? normalizeSkin(bestDropId)
    ?? inventory.find(item => bestDropId != null && String(item.skin.id) === String(bestDropId))?.skin;
  const needsHistory = tab === 'history' || (tab === 'stats' && bestDropId != null && !knownBest);
  const bestDrop = knownBest ?? dropSkin(history.find(item => {
    const skinId = item?.skin?.id ?? item?.skinId;
    return bestDropId != null && String(skinId ?? item?.id) === String(bestDropId);
  }));

  useEffect(() => {
    if (!needsHistory || !token) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort('timeout'), 15000);
    let active = true;
    setLoadingHistory(true);
    setHistoryError('');

    getHistory(token, controller.signal).then(result => {
      if (active) setHistory(result);
    }).catch(failure => {
      if (!active) return;
      if (failure.status === 401) onSessionExpired();
      else setHistoryError(controller.signal.aborted
        ? 'Сервер долго отвечает. Попробуйте ещё раз.'
        : failure.message);
    }).finally(() => {
      clearTimeout(timeout);
      if (active) setLoadingHistory(false);
    });
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [needsHistory, token, onSessionExpired, historyAttempt]);

  function handleTabKey(event, index) {
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setTab(tabs[next][0]);
    tabRefs.current[next].focus();
  }
  const [bonusOpen, setBonusOpen] = useState(false);
  const [bonus, setBonus] = useState(() => readDailyBonus(id));

  useEffect(() => {
    const refresh = () => setBonus(readDailyBonus(id));
    const clock = window.setInterval(refresh, 30000);
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    refresh();
    return () => {
      window.clearInterval(clock);
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [id]);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [notice, setNotice] = useState(null);

  async function sell(inventoryId) {
    if (pending) return;
    setNotice(null);
    try {
      const result = await onSell(inventoryId);
      if (result && !result.balanceUpdated) {
        setNotice({ message: 'Продажа выполнена. Перезагрузите страницу, чтобы проверить игровой баланс.' });
      }
    } catch (failure) {
      setNotice({ error: true, message: failure.message || 'Не удалось продать скин.' });
    }
  }

  return (
    <motion.div {...rise}>
      <section className="glass p-7">
        <h1 className="flex items-center gap-3 text-3xl font-black"><UserRound /> Мой профиль</h1>
        <p className="mt-6 text-lg font-semibold">{name}</p>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-bold">
          <span className="flex items-center gap-2" title="Игровой баланс"><Diamond size={17} className="text-sky-300" /> {bc == null ? '—' : fmt(bc)} ₽</span>
          <span className="flex items-center gap-2"><Gem size={17} className="text-token" /> {tokens == null ? '—' : fmt(tokens)} Tokens</span>
        </div>
        <button type="button" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-200 px-4 py-2 text-sm font-bold text-slate-950"
          disabled={Boolean(bonus)} onClick={() => setBonusOpen(true)}>
          <Gift size={17} aria-hidden="true" /> {bonus ? 'Бонус на сегодня получен' : 'Забрать ежедневный бонус'}
        </button>
      </section>
      <div role="tablist" aria-label="Разделы профиля" className="my-6 flex flex-wrap gap-2">
        {tabs.map(([key, label], index) => (
          <button key={key} type="button" role="tab" id={'profile-' + key}
            ref={element => { tabRefs.current[index] = element; }} aria-controls="profile-panel"
            aria-selected={tab === key} tabIndex={tab === key ? 0 : -1}
            onKeyDown={event => handleTabKey(event, index)} onClick={() => setTab(key)}
            className={tab === key ? 'ghost filter-active text-sm' : 'ghost text-sm'}>{label}</button>
        ))}
      </div>
      <div id="profile-panel" role="tabpanel" aria-labelledby={'profile-' + tab}>
        {tab === 'inventory' && <>
          <div className="my-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-black">Коллекция · {inventory.length}</h2>
            <button type="button" className="ghost text-sm"
              disabled={pending || inventory.length === 0} onClick={() => sell()}>Продать всё</button>
          </div>
          {notice && <p role={notice.error ? 'alert' : 'status'}
            className={`mb-4 text-sm ${notice.error ? 'text-rose-300' : 'text-slate-300'}`}>{notice.message}</p>}
          {inventory.length > 0 ? <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {inventory.map((item, index) => (
              <article key={item.id ?? `missing-id-${index}`} className="min-w-0">
                <SkinTile skin={item.skin} />
                <div className="mt-2 flex flex-wrap gap-2">
                  <button type="button" className="ghost flex-1 px-2 text-xs"
                    disabled={pending || item.id == null} onClick={() => sell(item.id)}>Продать</button>
                  <button type="button" className="ghost flex-1 px-2 text-xs"
                    onClick={() => setWithdrawOpen(true)}>Вывести</button>
                </div>
              </article>
            ))}
          </div> : <p className="glass caption p-5">Коллекция пока пуста</p>}
        </>}
        {tab === 'history' && <DropHistory history={history} loading={loadingHistory} error={historyError}
          onRetry={() => setHistoryAttempt(attempt => attempt + 1)} />}
        {tab === 'stats' && <ProfileStats bestDrop={bestDrop} favoriteCase={favoriteCase} tradeUrl={tradeUrl}
          token={token} onSaved={onTradeUrlSaved} onSessionExpired={onSessionExpired} />}
      </div>

      <AnimatePresence>
        {bonusOpen && <DailyBonusModal key="bonus" account={id} onClaim={setBonus} onClose={() => setBonusOpen(false)} />}
        {withdrawOpen && <Modal title="Вывод скинов" onClose={() => setWithdrawOpen(false)}>
          <h2 className="text-xl font-black">Вывод скинов временно недоступен</h2>
          <button type="button" className="ghost mt-5" onClick={() => setWithdrawOpen(false)}>Понятно</button>
        </Modal>}
      </AnimatePresence>
    </motion.div>
  );
}
