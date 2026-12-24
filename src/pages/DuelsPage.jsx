import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Swords, Trophy } from 'lucide-react';
import { CASES } from '../data';
import Modal from '../components/Modal';
import RouletteLane from '../components/RouletteLane';
import SkinTile from '../components/SkinTile';
import { getDuelRooms, createDuel, joinDuel, cancelDuel } from '../utils/api';
import { connectSocket, disconnectSocket } from '../utils/socket';
import { normalizeSkin } from '../utils/skin';
import { fmt, rise } from '../utils/format';

const same = (a, b) => a != null && b != null && String(a) === String(b);
function resultMatch(data) {
  const a = data.player1Drops?.map(drop => normalizeSkin(drop?.skin ?? drop));
  const b = data.player2Drops?.map(drop => normalizeSkin(drop?.skin ?? drop));
  if (data.matchId == null || !data.player1 || !data.player2 || !a?.length || a.length !== b?.length || a.some(s => !s) || b.some(s => !s)
    || !Number.isFinite(data.player1Score) || !Number.isFinite(data.player2Score)) throw new Error('Сервер вернул неполный результат матча. Обновите профиль.');
  return { ...data, player1Drops: a, player2Drops: b };
}

function CreateRoom({ busy, balance, onClose, onCreate }) {
  const [caseId, setCaseId] = useState(CASES[0].id);
  const [count, setCount] = useState(1);
  const [error, setError] = useState('');
  return <Modal title="Создать комнату" onClose={() => { if (!busy) onClose(); }}>
    <h2 className="text-2xl font-bold">Создать комнату</h2>
    <p className="caption mt-3">При создании комнаты деньги не списываются. Дождитесь соперника.</p>
    <form className="mt-5 space-y-4" onSubmit={async event => {
      event.preventDefault(); setError('');
      try { await onCreate(caseId, count); } catch (failure) { setError(failure.message); }
    }}>
      <label className="block">Кейс<select aria-label="Кейс" className="ghost mt-2 w-full" disabled={busy} value={caseId} onChange={event => setCaseId(event.target.value)}>
        {CASES.map(item => <option key={item.id} value={item.id}>{item.name} · {fmt(item.price)} ₽</option>)}
      </select></label>
      <label className="block">Количество кейсов<select aria-label="Количество кейсов" className="ghost mt-2 w-full" disabled={busy} value={count} onChange={event => setCount(Number(event.target.value))}>
        {Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
      </select></label>
      <p className="caption">Стоимость набора · {fmt(CASES.find(item => item.id === caseId).price * count)} ₽</p>
      <p className="caption">Игровой баланс · {balance == null ? '—' : fmt(balance)} ₽</p>
      {error && <p role="alert" className="text-rose-300">{error}</p>}
      <button type="submit" className="cta w-full" disabled={busy}>{busy ? 'Создаём…' : 'В бой'}</button>
    </form>
  </Modal>;
}

function Match({ match, onBack, visible }) {
  const [round, setRound] = useState(0);
  const done = useRef({ round: 0, lanes: new Set() });
  const finished = round === match.player1Drops.length;
  const index = Math.min(round, match.player1Drops.length - 1);
  const pool = CASES.find(item => item.id === match.caseId)?.skins ?? match.player1Drops.concat(match.player2Drops);
  const winner = same(match.winnerId, match.player1.id) ? match.player1.username : same(match.winnerId, match.player2.id) ? match.player2.username : null;
  function finish(lane) {
    if (finished || done.current.round !== round) return;
    done.current.lanes.add(lane);
    if (done.current.lanes.size === 2) { done.current = { round: round + 1, lanes: new Set() }; setRound(round + 1); }
  }
  return <motion.section {...rise} className="glass p-5 md:p-7">
    <h1 className="text-2xl font-bold">{match.caseName ?? 'Дуэль'} · Матч</h1>
    <p className="caption my-4" role="status">{finished ? 'Матч завершён' : `Раунд ${round + 1} из ${match.player1Drops.length}`}</p>
    <div className="space-y-5">
      <RouletteLane pool={pool} skin={match.player1Drops[index]} active={visible} sound={visible} resetKey={`${match.matchId}-${index}`} label={match.player1.username} onComplete={() => finish('p1')} />
      <RouletteLane pool={pool} skin={match.player2Drops[index]} active={visible} resetKey={`${match.matchId}-${index}`} label={match.player2.username} sound={false} onComplete={() => finish('p2')} />
    </div>
    {finished && <div className="mt-6" role="status">
      <Trophy className="mx-auto text-amber-300" aria-hidden="true" />
      <h2 className="my-3 text-center text-xl font-bold">{match.winnerId == null ? 'Ничья' : winner ? `Победитель · ${winner}` : 'Победитель не указан сервером'}</h2>
      <p className="caption text-center">{match.player1.username}: {fmt(match.player1Score)} ₽ · {match.player2.username}: {fmt(match.player2Score)} ₽</p>
      <div className="duel-results mt-5">{[match.player1Drops, match.player2Drops].map((drops, player) => <section key={player}>
        <h3 className="mb-3 font-bold">{player === 0 ? match.player1.username : match.player2.username}</h3>
        <div className="grid grid-cols-2 gap-2">{drops.map((skin, i) => <SkinTile key={i} skin={skin} />)}</div>
      </section>)}</div>
    </div>}
    <button type="button" className="ghost mt-6" onClick={onBack}>В лобби</button>
  </motion.section>;
}

export default function DuelsPage({ token, userId, balance, onFinished, onSessionExpired, visible = true }) {
  const [rooms, setRooms] = useState([]);
  const [match, setMatch] = useState(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const action = useRef(false);
  const seen = useRef(new Set());
  const callbacks = useRef({ onFinished, onSessionExpired });
  callbacks.current = { onFinished, onSessionExpired };
  const receiveRef = useRef(null);
  receiveRef.current = async (data, joined = false) => {
    if (!same(data?.player1?.id, userId) && !same(data?.player2?.id, userId)) return;
    if (seen.current.has(String(data.matchId))) return;
    try {
      const result = resultMatch(data);
      seen.current.add(String(result.matchId));
      setMatch(result); setOpen(false); setError('');
      await callbacks.current.onFinished(result, joined);
    } catch (failure) { setError(failure.message || 'Не удалось обновить результат.'); }
  };
  useEffect(() => {
    let active = true, revision = 0, requestId = 0;
    const controllers = new Set();
    const fail = failure => {
      if (!active) return;
      if (failure.status === 401) callbacks.current.onSessionExpired();
      else setError(failure.message || 'Не удалось загрузить комнаты.');
    };
    async function load() {
      const id = ++requestId, start = revision;
      const controller = new AbortController(); controllers.add(controller);
      try {
        const list = await getDuelRooms(token, AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]));
        if (!active || id !== requestId) return;
        if (start !== revision) { void load(); return; }
        setRooms(list); setLoaded(true); setError('');
      } catch (failure) { if (!controller.signal.aborted) fail(failure); }
      finally { controllers.delete(controller); if (active && id === requestId) setLoading(false); }
    }
    const socket = connectSocket();
    const onConnect = () => { setConnected(true); void load(); };
    const onDisconnect = () => setConnected(false);
    const onError = failure => { setConnected(false); if (active) setError(failure.message || 'Нет соединения с дуэлями.'); };
    const onCreated = room => { revision++; if (room?.id != null) setRooms(current => [room, ...current.filter(item => !same(item.id, room.id))]); };
    const onCancelled = data => { revision++; const id = data?.matchId ?? data?.id ?? data; setRooms(current => current.filter(item => !same(item.id, id))); };
    const onFinishedEvent = data => { onCancelled(data); void receiveRef.current(data); };
    socket.on('connect', onConnect); socket.on('disconnect', onDisconnect); socket.on('connect_error', onError);
    socket.on('duel:created', onCreated); socket.on('duel:cancelled', onCancelled); socket.on('duel:finished', onFinishedEvent);
    setLoading(true); void load(); if (socket.connected) setConnected(true);
    return () => {
      active = false; controllers.forEach(controller => controller.abort());
      socket.off('connect', onConnect); socket.off('disconnect', onDisconnect); socket.off('connect_error', onError);
      socket.off('duel:created', onCreated); socket.off('duel:cancelled', onCancelled); socket.off('duel:finished', onFinishedEvent);
      disconnectSocket();
    };
  }, [token, userId, attempt]);

  async function transact(task) {
    if (action.current) return;
    action.current = true; setBusy(true); setError('');
    try { return await task(); }
    catch (failure) { if (failure.status === 401) callbacks.current.onSessionExpired(); setError(failure.message); throw failure; }
    finally { action.current = false; setBusy(false); }
  }
  return <div hidden={!visible} className="duels-page">
    {error && <div className="case-open-error"><p role="alert">{error}</p>{match && <button type="button" className="ghost mt-3" onClick={() => {
      void callbacks.current.onFinished(match, false).then(() => setError('')).catch(failure => setError(failure.message));
    }}>Обновить профиль</button>}</div>}
    {match ? <Match key={match.matchId} match={match} visible={visible} onBack={() => { setMatch(null); setAttempt(value => value + 1); }} /> : <>
      <section className="glass p-6 mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-3"><Swords aria-hidden="true" />Дуэли 1 на 1</h1>
        <p className="caption mt-3">Создайте комнату или присоединитесь к сопернику.</p>
        <p className="caption mt-2" role="status">{connected ? 'Обновления в реальном времени' : 'Соединение с дуэлями восстанавливается…'}</p>
        <div className="flex flex-wrap gap-3 mt-5"><button type="button" className="cta" onClick={() => setOpen(true)}><Plus size={17} aria-hidden="true" />Создать комнату</button>
          <button type="button" className="ghost" disabled={busy} onClick={() => setAttempt(value => value + 1)}>Обновить комнаты</button></div>
      </section>
      {loading ? <p role="status" className="caption">Загружаем комнаты…</p> : !rooms.length ? <p className="glass p-6" role="status">{loaded ? 'Сейчас нет активных дуэлей. Создайте свою!' : 'Список комнат недоступен. Попробуйте обновить его.'}</p> : <div className="duel-rooms">
        {rooms.map(room => { const own = same(room.player1?.id, userId); return <article className="glass p-5 min-w-0" key={room.id}>
          <h2 className="text-lg font-bold break-words">{room.player1?.username ?? 'Игрок'}</h2>
          <p className="caption my-3">{room.caseName} · {room.count} шт. · {fmt(room.betAmount)} ₽</p>
          {own && <p className="mb-3 text-cyan-200" role="status">Ожидание соперника…</p>}
          <button type="button" className="ghost w-full" disabled={busy} onClick={() => {
            void transact(async () => {
              if (own) { await cancelDuel(room.id, token); setRooms(current => current.filter(item => !same(item.id, room.id))); }
              else { const result = await joinDuel(room.id, token); setRooms(current => current.filter(item => !same(item.id, room.id))); await receiveRef.current(result, true); }
            }).catch(() => {});
          }}>{own ? 'Отменить' : 'Присоединиться'}</button>
        </article>; })}
      </div>}
      {open && visible && <CreateRoom balance={balance} busy={busy} onClose={() => setOpen(false)} onCreate={(caseId, count) => transact(async () => {
        const room = await createDuel(caseId, count, token);
        if (room?.id == null) throw new Error('Сервер не вернул комнату. Обновите список перед повторной попыткой.');
        if (!seen.current.has(String(room.id))) setRooms(current => [room, ...current.filter(item => !same(item.id, room.id))]);
        setOpen(false);
      })} />}
    </>}
  </div>;
}
