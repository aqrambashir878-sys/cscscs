import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Plus, Swords, Trophy } from 'lucide-react';
import { CASES, INITIAL_ROOMS } from '../data';
import Modal from '../components/Modal';
import RouletteLane from '../components/RouletteLane';
import { fmt, rise } from '../utils/format';
import { getRandomSkin } from '../utils/random';

function CreateRoom({ balance, pending, onClose, onCreateDuel }) {
  const [caseId, setCaseId] = useState(CASES[0].id);
  const [count, setCount] = useState(3);
  const [error, setError] = useState('');
  const total = CASES.find(item => item.id === caseId).price * count;

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    setError('');
    try {
      await onCreateDuel(caseId, count);
    } catch (failure) {
      setError(failure.message || 'Не удалось создать комнату.');
    }
  }

  return <Modal title="Создать комнату" onClose={() => { if (!pending) onClose(); }}>
    <h2 className="text-2xl font-black">Создать комнату</h2>
    <p className="caption mt-2">Стоимость кейсов спишется с игрового баланса при создании комнаты.</p>
    <form className="mt-5 space-y-4" onSubmit={submit} aria-busy={pending}>
      <div>
        <label className="block mb-2" htmlFor="room-case">Кейс для игры</label>
        <select id="room-case" className="ghost w-full" value={caseId} disabled={pending}
          onChange={event => { setCaseId(event.target.value); setError(''); }}>
          {CASES.map(item => <option key={item.id} value={item.id}>{item.name} · {fmt(item.price)} ₽</option>)}
        </select>
      </div>
      <fieldset disabled={pending}>
        <legend className="mb-2">Количество кейсов</legend>
        <div className="grid grid-cols-3 gap-3">
          {[1, 3, 5].map(number => <button key={number} type="button" aria-pressed={count === number}
            className={`ghost ${count === number ? 'filter-active' : ''}`}
            onClick={() => { setCount(number); setError(''); }}>{number}</button>)}
        </div>
      </fieldset>
      <p className="caption">Стоимость набора · {fmt(total)} ₽</p>
      {balance != null && <p className="caption">Игровой баланс · {fmt(balance)} ₽</p>}
      <button className="cta w-full" type="submit" disabled={pending}>
        {pending ? 'Создаём комнату…' : 'Создать комнату'}
      </button>
      {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
    </form>
  </Modal>;
}

function serverRoom(result, caseId, count) {
  const match = result.match ?? result.duel ?? result.room ?? result;
  const opponent = match.opponent?.username ?? match.opponent?.name ?? match.opponent;
  return {
    ...match,
    server: true,
    id: match.id ?? result.matchId ?? result.duelId ?? result.roomId,
    caseId: match.caseId ?? match.case?.id ?? caseId,
    count: match.count ?? count,
    opponent: typeof opponent === 'string' ? opponent : '',
    balanceUnavailable: result.balanceUnavailable,
  };
}

function DuelsLobby({ onMatch, onCreateDuel, name, balance, pending }) {
  const [open, setOpen] = useState(false);

  async function createRoom(caseId, count) {
    const result = await onCreateDuel(caseId, count);
    if (!result) return;
    setOpen(false);
    onMatch(serverRoom(result, caseId, count));
  }
  return <motion.div {...rise}>
    <section className="glass p-7 mb-6 bg-gradient-to-r from-sky-950/90 to-slate-900/70">
      <h1 className="text-3xl font-black flex items-center gap-3"><Swords /> Дуэли 1 на 1</h1>
      <p className="caption mt-3">Создайте комнату или начните тренировочный матч с ботом.</p>
      <button className="cta mt-5 flex gap-2 items-center" onClick={() => setOpen(true)}><Plus size={19} /> Создать комнату</button>
    </section>
    <h2 className="text-2xl font-black mb-5">Тренировочные комнаты</h2>
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      {INITIAL_ROOMS.map(room => {
        const item = CASES.find(candidate => candidate.id === room.caseId);
        return <article className="glass p-5" key={room.id}>
          <div className="flex items-center gap-3"><Bot className="text-cyan-200" /><h3 className="font-black">{room.host}</h3></div>
          <p className="caption my-4">{item.name} · {room.count} шт. · бюджет {fmt(room.budget)} ₽</p>
          <button className="ghost w-full" onClick={() => onMatch({ ...room, host: name, opponent: room.host })}>В тренировку</button>
        </article>;
      })}
    </div>
    <AnimatePresence>{open && <CreateRoom balance={balance} pending={pending} onClose={() => setOpen(false)} onCreateDuel={createRoom} />}</AnimatePresence>
  </motion.div>;
}

function MatchScreen({ room, onBack, name }) {
  const [round, setRound] = useState(1);
  const [drops, setDrops] = useState(null);
  const [history, setHistory] = useState([]);
  const lanesDone = useRef(new Set());
  const item = CASES.find(candidate => candidate.id === room.caseId);
  const opponent = room.opponent || 'Соперник не назначен';
  const completed = Boolean(drops && history.length === round);
  const running = Boolean(drops && !completed);
  const finished = history.length === room.count;
  const totalA = history.reduce((sum, result) => sum + result.a.value, 0);
  const totalB = history.reduce((sum, result) => sum + result.b.value, 0);
  const winner = totalA === totalB ? 'Ничья' : totalA > totalB ? name : room.opponent;

  function advance() {
    if (running || finished) return;
    if (completed) {
      setRound(previous => previous + 1);
      setDrops(null);
      return;
    }
    lanesDone.current.clear();
    setDrops({ a: getRandomSkin(item.skins), b: getRandomSkin(item.skins) });
  }

  function finishLane(lane) {
    if (!running || lanesDone.current.has(lane)) return;
    lanesDone.current.add(lane);
    // Раунд засчитывается только после остановки обеих дорожек.
    if (lanesDone.current.size === 2) setHistory(previous => [...previous, drops]);
  }

  return <motion.div {...rise}>
    <button className="ghost mb-5" onClick={onBack} disabled={running}>← К лобби</button>
    <section className="glass p-5 md:p-7">
      <h1 className="text-center text-2xl font-black">{item?.name ?? room.case?.name ?? room.caseId} · раунд {round} / {room.count}</h1>
      {room.server && room.id != null && <p className="caption mt-2 text-center">Комната № {room.id}</p>}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 my-7 text-center">
        <div className="min-w-0"><h2 className="font-bold truncate">{name}</h2><p className="text-cyan-200">{fmt(totalA)} ₽</p></div>
        <span className="font-black text-3xl text-slate-400">VS</span>
        <div className="min-w-0"><h2 className="font-bold truncate">{opponent}</h2><p className="text-cyan-200">{fmt(totalB)} ₽</p></div>
      </div>
      {item?.skins.length > 0 && <div className="space-y-5">
        <RouletteLane pool={item.skins} skin={drops?.a} active={Boolean(drops)}
          resetKey={round} label={name} onComplete={() => finishLane('a')} />
        <RouletteLane pool={item.skins} skin={drops?.b} active={Boolean(drops)}
          resetKey={round} label={opponent} onComplete={() => finishLane('b')} />
      </div>}
      {completed && <p className="caption text-center mt-4" role="status">
        Итог раунда: {drops.a.name} (+{drops.a.value}) / {drops.b.name} (+{drops.b.value})
      </p>}
      <div className="text-center mt-6">
        {room.server ? <div role="status" className="space-y-2">
          <p>Комната создана</p>
          <p className="caption">Серверные раунды пока недоступны.</p>
          {room.balanceUnavailable && <p className="caption">Обновите страницу, чтобы проверить игровой баланс.</p>}
        </div> : finished ? <motion.div {...rise} className="event-panel rounded-xl p-6">
          <Trophy className="mx-auto text-amber-300" size={40} />
          <h2 className="text-2xl font-black mt-3">{winner === 'Ничья' ? winner : `Победитель · ${winner}`}</h2>
          <p className="caption mt-2">{fmt(totalA)} ₽ / {fmt(totalB)} ₽</p>
          <button className="ghost mt-4" onClick={onBack}>Вернуться в лобби</button>
        </motion.div> : <button className="cta" disabled={running} onClick={advance}>
          {running ? 'Прокрутка…' : completed ? 'Следующий раунд' : `Начать раунд ${round}`}
        </button>}
      </div>
    </section>
  </motion.div>;
}

export default function DuelsPage({ room, name, balance, pending, onMatch, onCreateDuel }) {
  return <AnimatePresence mode="wait" initial={false}>
    {room
      ? <MatchScreen key={room.id ?? "server-room"} room={room} name={name} onBack={() => onMatch(null)} />
      : <DuelsLobby key="lobby" name={name} balance={balance} pending={pending} onMatch={onMatch} onCreateDuel={onCreateDuel} />}
  </AnimatePresence>;
}
