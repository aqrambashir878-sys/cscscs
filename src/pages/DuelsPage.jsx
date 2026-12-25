import { pendingKey, clearPending } from '../utils/idempotency';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Swords, Trophy } from 'lucide-react';
import { CASES } from '../data';
import Modal from '../components/Modal';
import RouletteLane from '../components/RouletteLane';
import SkinTile from '../components/SkinTile';

import { connectSocket, disconnectSocket } from '../utils/socket';
import { normalizeSkin } from '../utils/skin';
import { fmt, rise } from '../utils/format';

const same = (a, b) => a != null && b != null && String(a) === String(b);
const DUEL_SPIN_SECONDS = 4.82;
// Let the existing 1.08 second prize clip finish before the lane key resets.
const ROUND_SETTLE_MS = 1100;
function CreateRoom({ busy, balance, onClose, onCreate }) {
  const [caseId, setCaseId] = useState(CASES[0].id);
  const [count, setCount] = useState(1);
  const [error, setError] = useState('');
  return <Modal title="Создать комнату" onClose={() => { if (!busy) onClose(); }}>
    <h2 className="text-2xl font-bold">Создать комнату</h2>
    <p className="caption mt-3">Создайте комнату и дождитесь соперника.</p>
    <form className="mt-5 space-y-4" onSubmit={async event => {
      event.preventDefault(); setError('');
      try { await onCreate(caseId, count); } catch (failure) { setError(failure.message); }
    }}>
      <label className="block">Кейс<select aria-label="Кейс" className="ghost mt-2 w-full" disabled={busy} value={caseId} onChange={event => setCaseId(event.target.value)}>
        {CASES.map(item => <option key={item.id} value={item.id}>{item.name} · {fmt(item.price)} ₽</option>)}
      </select></label>
      <label className="block">Количество кейсов<select aria-label="Количество кейсов" className="ghost mt-2 w-full" disabled={busy} value={count} onChange={event => setCount(Number(event.target.value))}>
        {Array.from({ length: 5 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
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
  const [settled, setSettled] = useState(false);
  const done = useRef({ round: 0, lanes: new Set() });
  const finished = round === match.player1Drops.length;
  const index = Math.min(round, match.player1Drops.length - 1);
  const pool = CASES.find(item => item.id === match.caseId)?.skins ?? match.player1Drops.concat(match.player2Drops);
  const winner = match.winnerName;
  useEffect(() => {
    if (!settled || !visible) return;
    const timer = setTimeout(() => {
      done.current = { round: round + 1, lanes: new Set() };
      setRound(round + 1);
      setSettled(false);
    }, ROUND_SETTLE_MS);
    return () => clearTimeout(timer);
  }, [settled, visible, round]);
  function finish(lane) {
    if (finished || settled || done.current.round !== round || done.current.lanes.has(lane)) return;
    done.current.lanes.add(lane);
    if (done.current.lanes.size === 2) {
      if (round + 1 === match.player1Drops.length) setRound(round + 1);
      else setSettled(true);
    }
  }
  return <motion.section {...rise} className="glass p-5 md:p-7">
    <h1 className="text-2xl font-bold">{match.caseName ?? 'Дуэль'} · Матч</h1>
    <p className="caption my-4" role="status">{finished ? 'Матч завершён' : `Раунд ${round + 1} из ${match.player1Drops.length}`}</p>
    <div className="space-y-5">
      <RouletteLane pool={pool} skin={match.player1Drops[index]} active={visible} sound={visible}
        duration={DUEL_SPIN_SECONDS} lateBrake dropSound
        resetKey={`${match.matchId}-${index}`} label={match.player1.username} onComplete={() => finish('p1')} />
      <RouletteLane pool={pool} skin={match.player2Drops[index]} active={visible}
        duration={DUEL_SPIN_SECONDS} lateBrake
        resetKey={`${match.matchId}-${index}`} label={match.player2.username} sound={false} onComplete={() => finish('p2')} />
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

export default function DuelsPage({ token, userId, balance, onFinished, visible = true }) {
  const [rooms, setRooms] = useState([]);
  const [history, setHistory] = useState([]);
  const resumeKey = `bsite-duel-resume:${userId}`;
  const [match, setMatch] = useState(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [connected, setConnected] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [cancelling, setCancelling] = useState([]);
  const socketRef = useRef(null);
  const setVisibleResult = useRef(() => {});
  const known = useRef(new Map());
  const seen = useRef(new Set());
  const locked = useRef(false);
  const callbacks = useRef(onFinished);
  callbacks.current = onFinished;
  useEffect(() => {
    if (!visible) return;
    let active = true;
    const socket = connectSocket(); socketRef.current = socket;
    const onConnect = () => { if (active) {
      setConnected(true); setError(''); setCancelling([]);
      socket.timeout(12000).emit('duels:history', {}, (failure, ack) => {
        if (!active) return;
        if (failure || ack?.error) { setError(ack?.error || 'История дуэлей временно недоступна.'); return; }
        const matches = Array.isArray(ack?.matches) ? ack.matches : [];
        setHistory(matches);
        let resume; try { resume = localStorage.getItem(resumeKey); } catch {}
        const saved = matches.find(row => String(row.roomId) === resume);
        if (saved) onStart(saved);
      });
    } };
    const onDisconnect = () => { if (active) { setConnected(false); setLoaded(false); setBusy(false); locked.current = false; } };
    const onError = failure => { if (active) { setConnected(false); setError(failure.message || 'Нет соединения с дуэлями.'); } };
    const onList = list => {
      if (!active) return;
      if (!Array.isArray(list)) { setError('Сервер вернул неверный список комнат.'); return; }
      const ids = new Set();
      const unique = list.filter(room => room?.id != null && !ids.has(String(room.id)) && ids.add(String(room.id)));
      unique.forEach(room => known.current.set(String(room.id), room));
      setRooms(unique); setLoaded(true); setCancelling([]);
    };
    const onStart = data => {
      if (!active || data?.roomId == null || seen.current.has(String(data.roomId))) return;
      // The server sends this event only to the two participants.
      Promise.resolve(callbacks.current?.(data)).catch(failure => setError(failure.message || 'Не удалось обновить профиль.'));
      clearPending(JSON.stringify(['duels:join', userId, data.roomId]));
      try { localStorage.setItem(resumeKey, String(data.roomId)); } catch {}
      try {
        const a = data.hostDrops?.map(drop => normalizeSkin(drop?.skin ?? drop));
        const b = data.guestDrops?.map(drop => normalizeSkin(drop?.skin ?? drop));
        if (!a?.length || a.length !== b?.length || a.some(s => !s) || b.some(s => !s) || !Number.isFinite(data.hostScore) || !Number.isFinite(data.guestScore)) throw new Error('Сервер вернул неполный результат матча.');
        const room = known.current.get(String(data.roomId)) ?? { hostId: data.hostId, hostName: data.hostName, caseId: data.caseId };
        const isHost = room ? same(room.hostId, userId) : null;
        const hostName = room?.hostName ?? (isHost === false ? data.opponentName : 'Хозяин комнаты');
        const guestName = data.guestName ?? (isHost === true ? data.opponentName : isHost === false ? 'Вы' : 'Гость');
        const hostId = room?.hostId;
        const hostWins = data.winnerId == null ? null : hostId != null ? same(data.winnerId, hostId) : data.hostWon;
        const winnerName = data.winnerId == null ? null : same(data.winnerId, userId) ? 'Вы' : data.opponentName || (hostWins ? hostName : guestName);
        seen.current.add(String(data.roomId));
        setHistory(current => [data, ...current.filter(row => String(row.roomId) !== String(data.roomId))].slice(0, 20));
        setMatch({ ...data, matchId: data.roomId, caseId: room?.caseId, caseName: CASES.find(c => c.id === room?.caseId)?.name,
          player1Drops: a, player2Drops: b, player1Score: data.hostScore, player2Score: data.guestScore,
          player1: { id: hostId, username: hostName }, player2: { username: guestName }, winnerName });
        setRooms(current => current.filter(room => !same(room.id, data.roomId))); setOpen(false); setError('');
      } catch (failure) { setError(failure.message); }
    };
    setVisibleResult.current = onStart;
    socket.on('connect', onConnect); socket.on('disconnect', onDisconnect); socket.on('connect_error', onError);
    socket.on('duels:list', onList); socket.on('duels:start', onStart);
    setLoaded(false); if (socket.connected) onConnect();
    return () => {
      active = false; socketRef.current = null; locked.current = false; setBusy(false); setConnected(false);
      socket.off('connect', onConnect); socket.off('disconnect', onDisconnect); socket.off('connect_error', onError);
      socket.off('duels:list', onList); socket.off('duels:start', onStart); disconnectSocket();
    };
  }, [visible, token, userId]);

  async function emitAck(event, payload) {
    const socket = socketRef.current;
    if (!socket?.connected) throw new Error('Нет соединения с сервером.');
    if (locked.current) throw new Error('Дождитесь ответа сервера.');
    const scope = event === 'duels:join' ? JSON.stringify([event, userId, payload.roomId]) : null;
    if (scope) payload = { ...payload, idempotencyKey: pendingKey(scope) };
    locked.current = true; setBusy(true); setError('');
    try {
      return await new Promise((resolve, reject) => {
        socket.timeout(12000).emit(event, payload, (failure, ack) => {
          if (socketRef.current !== socket) { reject(new Error('Соединение закрыто.')); return; }
          if (failure) reject(new Error('Сервер не подтвердил действие. Проверьте список комнат перед повторной попыткой.'));
          else if (ack?.error) { if (scope) clearPending(scope); reject(new Error(typeof ack.error === 'string' ? ack.error : ack.error.message || 'Ошибка сервера.')); }
          else if (ack?.ok !== true) reject(new Error('Сервер не подтвердил действие.'));
          else { if (scope) clearPending(scope); resolve(ack); }
        });
      });
    } catch (failure) { setError(failure.message); throw failure; }
    finally { locked.current = false; setBusy(false); }
  }
  return <div hidden={!visible} className="duels-page">
    {error && <p className="case-open-error" role="alert">{error}</p>}
    {match ? <Match key={match.matchId} match={match} visible={visible} onBack={() => { setMatch(null); try { localStorage.removeItem(resumeKey); } catch {} }} /> : <>
      <section className="glass p-6 mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-3"><Swords aria-hidden="true" />Дуэли 1 на 1</h1>
        <p className="caption mt-3">Создайте комнату или присоединитесь к сопернику.</p>
        <p className="caption mt-2" role="status">{connected ? 'Обновления в реальном времени' : 'Соединение с дуэлями восстанавливается…'}</p>
        <button type="button" className="cta mt-5" disabled={!connected || busy} onClick={() => setOpen(true)}><Plus size={17} aria-hidden="true" />Создать комнату</button>
      </section>
      {!loaded ? <p className="caption" role="status">Ожидаем список комнат…</p> : !rooms.length ? <p className="glass p-6" role="status">Сейчас нет активных дуэлей. Создайте свою!</p> : <div className="duel-rooms">
        {rooms.map(room => { const own = same(room.hostId, userId); const item = CASES.find(c => c.id === room.caseId); return <article className="glass p-5 min-w-0" key={room.id}>
          <h2 className="text-lg font-bold break-words">{room.hostName}</h2>
          <p className="caption my-3">{item?.name ?? room.caseId} · {room.count} шт. · {fmt(room.price)} ₽</p>
          {own && <p className="mb-3 text-cyan-200" role="status">Ожидание соперника…</p>}
          <button type="button" className="ghost w-full" disabled={!connected || busy || cancelling.includes(room.id)} onClick={() => {
            if (own) { setCancelling(current => [...current, room.id]); socketRef.current.emit('duels:cancel', { roomId: room.id }); }
            else { known.current.set(String(room.id), room); void emitAck('duels:join', { roomId: room.id }).catch(() => {}); }
          }}>{cancelling.includes(room.id) ? 'Отменяем…' : own ? 'Отменить' : 'Присоединиться'}</button>
        </article>; })}
      </div>}
      {open && visible && <CreateRoom balance={balance} busy={busy} onClose={() => setOpen(false)} onCreate={async (caseId, count) => {
        const ack = await emitAck('duels:create', { caseId, count });
        if (ack.room?.id == null) throw new Error('Сервер не вернул комнату.');
        known.current.set(String(ack.room.id), ack.room);
        if (!seen.current.has(String(ack.room.id))) setRooms(current => [ack.room, ...current.filter(room => !same(room.id, ack.room.id))]);
        setOpen(false);
      }} />}
    </>}
    {!match && history.length > 0 && <section className="glass p-5 mt-6"><h2 className="text-xl font-bold mb-4">История дуэлей</h2><div className="space-y-2">{history.map(row => <button type="button" key={row.roomId} className="ghost w-full justify-between" onClick={() => {
      seen.current.delete(String(row.roomId));
      const socket = socketRef.current;
      // Refreshing the server snapshot also supplies the current account balance.
      socket.timeout(12000).emit('duels:history', {}, (failure, ack) => {
        if (failure || ack?.error) { setError(ack?.error || 'Не удалось загрузить результат.'); return; }
        const saved = ack.matches?.find(item => item.roomId === row.roomId);
        if (saved) { try { localStorage.setItem(resumeKey, String(saved.roomId)); } catch {} setHistory(ack.matches); setVisibleResult.current(saved); }
      });
    }}><span>{row.opponentName || 'Соперник'} · {row.hostScore} / {row.guestScore}</span><span>Посмотреть результат</span></button>)}</div></section>}
  </div>;
}
