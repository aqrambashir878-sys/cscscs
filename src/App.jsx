import React from 'react';
import ReactDOM from 'react-dom/client'
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Diamond, Gem, Trophy, Swords, UserRound, Gift, Snowflake, X, Plus, ChevronRight, House, Shield, CheckCircle2, Clock3 } from 'lucide-react';
import { CASES, SKINS, QUESTIONS, INITIAL_ROOMS } from './data';

const fmt = value => new Intl.NumberFormat('ru-RU').format(value);
const dayKey = () => new Date().toLocaleDateString('en-CA');
const defaultQuiz = () => ({ date: dayKey(), answers: [], awarded: 0 });
function loadQuiz() {
  try {
    const saved = JSON.parse(localStorage.getItem('bsite-quiz-v1') || 'null');
    return saved && saved.date === dayKey() && Array.isArray(saved.answers) ? saved : defaultQuiz();
  } catch { return defaultQuiz(); }
}
function untilMidnight(now) {
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const secs = Math.max(0, Math.floor((end - now) / 1000));
  return `${String(Math.floor(secs / 3600)).padStart(2, '0')}:${String(Math.floor((secs % 3600) / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
}
const rise = { initial: { opacity: 0, y: 17 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: .3 } };

function Header({ page, onNavigate, bc, tokens, name }) {
  const menu = [['cases','Кейсы'],['duels','Дуэли'],['upgrades','Апгрейды'],['quizzes','Опросы']];
  return <header className="relative z-20 border-b border-sky-200/10 bg-[#07111e]/90 backdrop-blur-2xl">
    <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap items-center gap-3">
      <button onClick={() => onNavigate('home')} className="group relative text-2xl italic tracking-tighter font-black text-cyan-100 hover:text-white mr-2" aria-label="Главная B-SITE">
        <span className="absolute -top-2 left-2 text-sm not-italic">❄</span><span className="text-sky-300">B</span>-SITE
      </button>
      <nav className="flex flex-wrap gap-1" aria-label="Главная навигация">{menu.map(([key,label]) => <button key={key} onClick={() => onNavigate(key)} className={`px-3 py-2 rounded-xl text-sm font-bold ${page === key ? 'bg-sky-300/15 text-cyan-200 shadow-ice' : 'text-slate-300 hover:bg-slate-700/40'}`}>{label}</button>)}</nav>
      <div className="ml-auto flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2 rounded-xl bg-sky-400/10 border border-sky-400/20 px-3 py-2 text-sm font-extrabold"><Diamond size={17} className="text-blue-400" fill="#3b82f6"/><span>{fmt(bc)} BC</span></div>
        <div className="flex items-center gap-2 rounded-xl bg-emerald-400/10 border border-emerald-400/25 px-3 py-2 text-sm font-extrabold text-token shadow-token"><Gem size={18}/><span>{fmt(tokens)} Tokens</span></div>
        <button onClick={() => onNavigate('profile')} className={`ghost flex items-center gap-2 text-sm ${page === 'profile' ? 'text-cyan-200' : ''}`}><UserRound size={17}/><span className="max-w-24 truncate">{name}</span></button>
      </div>
    </div>
    <div className="h-3 flex justify-around overflow-hidden border-t border-cyan-100/5">{Array.from({ length: 34 }, (_,i) => <span key={i} style={{ backgroundColor: ['#9de9ff','#55ffac','#ffd687','#ff7a91'][i%4], boxShadow: `0 0 11px ${['#9de9ff','#55ffac','#ffd687','#ff7a91'][i%4]}` }} className="h-2 w-1.5 rounded-b-full opacity-75" />)}</div>
  </header>;
}
function SnowBackdrop() {
  const flakes = useMemo(() => Array.from({length: 34}, (_,i) => ({left:`${(i*53.7)%100}%`, fontSize:10+(i*7)%12, duration:`${11+(i*3)%14}s`, delay:`-${i*.76}s`})), []);
  return <div aria-hidden className="fixed inset-0 z-0 pointer-events-none overflow-hidden">{flakes.map((f,i) => <span key={i} className="snowflake text-sky-100" style={{left:f.left,fontSize:f.fontSize,'--duration':f.duration,'--delay':f.delay}}>✳</span>)}</div>;
}
function CaseIllustration({ caseData, large = false }) {
  return <div className={`relative mx-auto grid place-items-center ${large ? 'h-48' : 'h-36'}`}>
    <div className="absolute inset-x-7 bottom-2 h-8 rounded-full blur-2xl opacity-60" style={{background:caseData.color}}/>
    <motion.div whileHover={{rotate:-3,y:-5}} className="relative" style={{filter:`drop-shadow(0 10px 24px ${caseData.color}65)`}}>
      <svg viewBox="0 0 200 155" className={large ? 'w-60 max-w-full' : 'w-40 max-w-full'} aria-hidden>
        <path d="M22 51L66 21H179V109L137 139H22Z" fill="#23364b" stroke={caseData.color} strokeWidth="3"/>
        <path d="M22 51H137L179 21H66Z" fill={caseData.color} fillOpacity=".42" stroke={caseData.color} strokeWidth="2"/>
        <path d="M137 51V139L179 109V21" fill={caseData.color} fillOpacity=".24" stroke={caseData.color} strokeWidth="2"/>
        <path d="M22 75H137L179 44M53 51V139M106 51V139" stroke={caseData.color} strokeWidth="5" opacity=".8"/>
        <path d="M22 51L66 21H179L137 51C120 56 111 51 98 51S65 59 51 51S29 56 22 51" fill="#e9f9ff" opacity=".85"/>
        <rect x="67" y="78" width="37" height="32" rx="4" fill="#0a1525" stroke={caseData.color} strokeWidth="2"/>
        <text x="85" y="100" fill={caseData.color} textAnchor="middle" fontSize="23" fontWeight="900">B</text>
      </svg>
      <span className="absolute inset-0 flex justify-center items-center text-4xl -translate-y-6 drop-shadow-lg">{caseData.emoji}</span>
    </motion.div>
  </div>;
}
function CaseCard({ caseData, onOpen }) {
  return <motion.button whileHover={{y:-8,scale:1.025}} whileTap={{scale:.98}} onClick={onOpen} className="group relative w-full overflow-hidden rounded-[24px] p-[1px] text-left transition-shadow duration-300" style={{background:`linear-gradient(145deg,${caseData.color}66,transparent 55%,${caseData.color}22)`,boxShadow:`0 16px 35px #0008, 0 0 28px ${caseData.color}25`}}>
    <div className="relative h-full rounded-[23px] bg-gradient-to-br from-slate-800 via-[#132439] to-[#0c1726] p-4">
      <div className="flex justify-between items-center"><span className="text-[10px] tracking-[.2em] uppercase font-bold" style={{color:caseData.color}}>{caseData.rarity}</span><Snowflake size={15} className="text-sky-300/55"/></div>
      <CaseIllustration caseData={caseData}/>
      <h3 className="font-black tracking-wide text-lg uppercase">{caseData.name}</h3>
      <div className="mt-3 flex justify-between items-center"><span className="text-slate-300 text-xs">Коллекция</span><span className="font-black text-cyan-200">{fmt(caseData.price)} BC</span></div>
    </div>
  </motion.button>;
}
function HomePage({ onNavigate, onCase }) {
  return <motion.div {...rise} className="space-y-8">
    <div className="glass relative overflow-hidden px-6 py-10 md:p-12 bg-gradient-to-r from-[#193752]/90 via-[#15334d]/90 to-[#0b2035]/90">
      <div className="absolute right-8 top-2 text-8xl opacity-25 hidden sm:block">🎄</div>
      <div className="absolute bottom-1 right-28 text-7xl opacity-45 hidden sm:block">🎁</div>
      <span className="uppercase tracking-[.3em] text-xs font-extrabold text-cyan-200">❄ Frost Season / Winter Edition</span>
      <h1 className="mt-5 text-4xl md:text-6xl font-black max-w-xl">ЗИМА ПРИШЛА<br/><span className="text-cyan-200">НА B-SITE</span></h1>
      <p className="max-w-xl mt-4 text-slate-300">Зимние коллекции, ежедневные опросы с Tokens и тренировочные соревнования.</p>
      <div className="flex flex-wrap gap-3 mt-8"><button className="cta" onClick={() => onNavigate('cases')}>Каталог кейсов</button><button className="ghost" onClick={() => onNavigate('quizzes')}>Получить Tokens</button></div>
    </div>
    <section><div className="flex justify-between items-center mb-5"><h2 className="text-2xl font-black">Праздничные кейсы</h2><button className="text-cyan-200 flex items-center gap-1" onClick={() => onNavigate('cases')}>Все <ChevronRight size={17}/></button></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{CASES.slice(0,3).map(c => <CaseCard key={c.id} caseData={c} onOpen={() => onCase(c)}/>)}</div></section>
    <section><h2 className="text-2xl font-black mb-5">Новости B-SITE</h2><div className="grid md:grid-cols-3 gap-4">{[['❄','Frost Season','Новая зимняя тема, подсветка кейсов и гирлянды.'],['💎','Tokens','5 вопросов в день — до 5 Tokens за правильные ответы.'],['⚔️','Training Battles','Сравнение коллекций с ботами и таблица результатов.']].map(([icon,title,desc]) => <div key={title} className="glass p-5"><span className="text-4xl">{icon}</span><h3 className="font-bold text-lg mt-3">{title}</h3><p className="caption mt-1">{desc}</p></div>)}</div></section>
  </motion.div>;
}
function CasesPage({ onCase }) {
  const [query,setQuery] = useState('');
  return <motion.div {...rise}><div className="glass p-7 mb-6"><span className="text-cyan-200 text-xs tracking-widest">WINTER COLLECTIONS</span><h1 className="text-3xl font-black mt-2">КЕЙСЫ</h1><p className="caption mt-2">Коллекции B-SITE для бесплатного просмотра.</p></div><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Поиск кейса..." className="bg-panel/80 rounded-xl p-3 border border-white/10 w-full mb-6 outline-none focus:border-cyan-300"/><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{CASES.filter(c=>c.name.toLowerCase().includes(query.toLowerCase())).map(c=><CaseCard key={c.id} caseData={c} onOpen={()=>onCase(c)}/>)}</div></motion.div>;
}
function SkinTile({ skin, compact=false }) {
  return <div className={`shrink-0 rounded-xl border border-white/10 bg-[#1a2c40] text-center ${compact ? 'w-[130px] h-[132px] p-2' : 'p-4'}`} style={{borderBottom:`3px solid ${skin.color}`}}><div className="text-3xl mb-2" style={{filter:`drop-shadow(0 0 9px ${skin.color})`}}>✦</div><div className="text-xs text-slate-400">{skin.gun}</div><div className="font-bold text-xs mt-1 line-clamp-2">{skin.name}</div><div className="text-xs text-cyan-200 mt-1">{fmt(skin.value)} BC</div></div>;
}
function CaseDetail({ chosen, onBack, collection, addSkin }) {
  const [preview,setPreview] = useState(false);
  const [target,setTarget] = useState(0);
  const [finished,setFinished] = useState(false);
  const [viewWidth,setViewWidth] = useState(600);
  const viewportRef = useRef(null);
  const reduced = useReducedMotion();
  const reel = useMemo(() => Array.from({length:38},(_,i)=>SKINS[(i*3+chosen.price/50)%SKINS.length | 0]),[chosen]);
  const reelItems = useMemo(() => reel.map((s,i)=>i===31 ? SKINS[target] : s),[reel,target]);
  useEffect(()=>{const el=viewportRef.current; if(!el)return; if(typeof ResizeObserver==='undefined'){setViewWidth(el.clientWidth);return}const observer=new ResizeObserver(()=>setViewWidth(el.clientWidth)); observer.observe(el);setViewWidth(el.clientWidth);return()=>observer.disconnect()},[]);
  const start = () => {if(preview)return;setFinished(false);setPreview(true);};
  return <motion.div {...rise}><button className="ghost mb-4" onClick={onBack} disabled={preview}>← Назад к кейсам</button><div className="glass p-6 text-center"><CaseIllustration caseData={chosen} large/><h1 className="text-3xl uppercase font-black">{chosen.name}</h1><p className="text-cyan-200 mt-2">{fmt(chosen.price)} BC · условная цена коллекции</p><p className="caption mt-2">Бесплатный предпросмотр: выбранный предмет показан без ставок.</p></div><div className="relative mt-5 mb-4 overflow-hidden rounded-2xl border border-cyan-100/20 bg-[#081321]" ref={viewportRef}><div className="absolute left-1/2 top-0 bottom-0 w-1 bg-cyan-200 shadow-ice z-10"/><motion.div className="flex gap-[10px] py-3" initial={false} animate={{x:preview ? -(31*140+65-viewWidth/2) : 0}} transition={{duration:reduced ? .1 : 4.2,ease:[.12,.7,.13,1]}} onAnimationComplete={()=>{if(preview){setPreview(false);setFinished(true)}}}>{reelItems.map((s,i)=><SkinTile skin={s} compact key={i}/>)}</motion.div></div><div className="flex flex-wrap items-center justify-center gap-3"><select className="ghost max-w-full" value={target} disabled={preview} onChange={e=>{setTarget(Number(e.target.value));setFinished(false)}}>{SKINS.map((s,i)=><option value={i} key={s.name}>{s.gun} | {s.name}</option>)}</select><button className="cta" onClick={start} disabled={preview}>{preview?'Прокрутка...':'Тест открытия'}</button></div><AnimatePresence>{finished && <motion.div {...rise} className="glass p-5 mt-5 text-center"><p className="text-cyan-200 font-extrabold">Предпросмотр: {SKINS[target].gun} | {SKINS[target].name}</p><button className="ghost mt-3" onClick={()=>addSkin(target)} disabled={collection.includes(target)}>{collection.includes(target)?'Уже в коллекции':'Добавить в коллекцию бесплатно'}</button></motion.div>}</AnimatePresence><h2 className="text-2xl font-black my-6">Содержимое кейса</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{SKINS.map((s,i)=><SkinTile key={i} skin={s}/>)}</div></motion.div>;
}
function Modal({ children, onClose }) {
  useEffect(()=>{const key=e=>{if(e.key==='Escape')onClose()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[onClose]);
  return <motion.div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md grid place-items-center p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><motion.div role="dialog" aria-modal="true" className="w-full max-w-lg rounded-3xl bg-slate-800/80 border border-cyan-200/20 shadow-ice backdrop-blur-2xl p-6" initial={{scale:.88,y:35,opacity:0}} animate={{scale:1,y:0,opacity:1}} exit={{scale:.9,y:25,opacity:0}} transition={{type:'spring',stiffness:300,damping:26}}><button className="float-right text-slate-300 hover:text-white" onClick={onClose} aria-label="Закрыть"><X size={21}/></button>{children}</motion.div></motion.div>;
}
function QuizPage({ quiz, setQuiz, tokens, setTokens }) {
  const [now,setNow] = useState(()=>new Date());
  const [selected,setSelected] = useState(null);
  const [showDone,setShowDone] = useState(false);
  const [burst,setBurst] = useState(false);
  const index = quiz.answers.length;
  useEffect(()=>{const id=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(id)},[]);
  useEffect(()=>{if(dayKey()!==quiz.date){setQuiz(defaultQuiz());setSelected(null);setShowDone(false)}},[now,quiz.date,setQuiz]);
  useEffect(()=>{setSelected(null)},[index]);
  const choose = option => {
    if(selected!==null || index >= QUESTIONS.length)return;
    setSelected(option);
    const correct = option===QUESTIONS[index].correct;
    setBurst(correct);
    if(correct){setTokens(v=>v+1)}
  };
  const next = () => {
    if(selected===null)return;
    const correct = selected===QUESTIONS[index].correct;
    const nextQuiz={...quiz,answers:[...quiz.answers,correct],awarded:quiz.awarded+(correct?1:0)};
    setQuiz(nextQuiz);setSelected(null);setBurst(false);
    if(nextQuiz.answers.length===5)setShowDone(true);
  };
  const complete=index>=5;
  return <motion.div {...rise} className="max-w-3xl mx-auto"><div className="glass p-6 md:p-8 mb-6"><span className="text-token uppercase tracking-[.2em] text-xs font-bold">Daily Quizzes</span><h1 className="text-3xl font-black mt-3">ЕЖЕДНЕВНЫЕ ОПРОСЫ</h1><div className="flex items-center gap-2 mt-4 text-slate-300"><Clock3 size={18} className="text-token"/>До новых вопросов: <span className="text-white font-extrabold tabular-nums">{untilMidnight(now)}</span></div><div className="grid grid-cols-5 gap-2 mt-6">{Array.from({length:5},(_,i)=><div key={i} className={`h-3 rounded-full transition-all ${i<index ? 'bg-token shadow-token' : 'bg-slate-700'}`}/>)}</div><div className="flex justify-between mt-3 text-xs text-slate-400"><span>Пройдено {index}/5</span><span className="text-token font-bold">Заработано сегодня: {quiz.awarded} Tokens</span></div></div>
    {complete ? <div className="glass p-10 text-center"><CheckCircle2 size={54} className="text-token mx-auto"/><h2 className="text-2xl font-black mt-5">Вопросы на сегодня закончились</h2><p className="caption mt-2">Результат: {quiz.awarded} из 5 Tokens. Новые вопросы будут доступны после полуночи.</p></div> : <div className="glass p-6 md:p-8 relative overflow-hidden"><span className="text-token text-sm font-extrabold">ВОПРОС {index+1} / 5</span><h2 className="text-xl md:text-2xl font-black mt-4 mb-8">{QUESTIONS[index].question}</h2><div className="grid sm:grid-cols-2 gap-3">{QUESTIONS[index].options.map((option,i)=>{
      const answerCorrect=i===QUESTIONS[index].correct;
      const checked=selected!==null;
      const cls=!checked?'hover:border-cyan-200/60 bg-slate-800/70':answerCorrect?'bg-emerald-500/25 border-emerald-400 text-emerald-100':i===selected?'bg-rose-500/25 border-rose-400 text-rose-100':'bg-slate-900/80 opacity-60';
      return <motion.button key={option} whileTap={{scale:.97}} disabled={checked} className={`rounded-2xl border border-white/10 p-4 text-left font-semibold ${cls}`} onClick={()=>choose(i)}>{String.fromCharCode(65+i)}. {option}</motion.button>;
    })}</div><AnimatePresence>{burst&&<motion.div initial={{y:20,opacity:0,scale:.4}} animate={{y:-18,opacity:1,scale:1.2}} exit={{y:-75,opacity:0}} transition={{duration:.65}} className="absolute top-12 right-10 text-token font-black text-xl pointer-events-none">+1 Token ✦</motion.div>}</AnimatePresence>{selected!==null&&<motion.div {...rise} className="mt-6 flex items-center justify-between gap-3 flex-wrap"><span className={selected===QUESTIONS[index].correct?'text-token':'text-rose-300'}>{selected===QUESTIONS[index].correct?'Верно! +1 Token':'Неверно. Правильный ответ: '+QUESTIONS[index].options[QUESTIONS[index].correct]}</span><button className="cta" onClick={next}>{index===4?'Завершить опрос':'Следующий вопрос →'}</button></motion.div>}</div>}
    <AnimatePresence>{showDone&&<Modal onClose={()=>setShowDone(false)}><div className="text-center pt-6"><Trophy size={60} className="text-amber-300 mx-auto"/><h2 className="text-2xl font-black mt-4">Ежедневный опрос пройден!</h2><p className="mt-4 text-token text-xl font-black">Вы получили {quiz.awarded} {quiz.awarded===1?'Жетон':'Жетонов'}</p><p className="caption mt-2">За каждый правильный ответ начисляется 1 Token.</p><button className="cta mt-6" onClick={()=>setShowDone(false)}>Отлично!</button></div></Modal>}</AnimatePresence>
  </motion.div>;
}
function DuelsLobby({ onMatch, name }) {
  const [rooms,setRooms] = useState(INITIAL_ROOMS);
  const [open,setOpen]=useState(false);
  const [budget,setBudget]=useState(1000);
  const [caseId,setCaseId]=useState('snow');
  const [count,setCount]=useState(3);
  const chosen=CASES.find(c=>c.id===caseId);
  const total=chosen.price*count;
  const create=()=>{const room={id:Date.now(),host:name,icon:'🧑‍🚀',budget,caseId,count};setRooms(prev=>[room,...prev]);setOpen(false);onMatch({...room,opponent:'Frost Bot'})};
  return <motion.div {...rise}><div className="glass p-7 mb-6 bg-gradient-to-r from-sky-950/90 to-slate-900/70"><div className="flex gap-2 items-center text-cyan-200 text-xs tracking-widest"><Swords size={16}/> FROST ARENA</div><h1 className="text-3xl font-black mt-2">ДУЭЛИ 1 VS 1</h1><p className="caption mt-2">Тренировочные матчи против симулированных соперников. Выбор бюджета набора без ставок и передачи предметов.</p><button className="cta mt-5 flex gap-2 items-center" onClick={()=>setOpen(true)}><Plus size={19}/> Создать комнату</button></div><div className="flex justify-between items-center mb-5"><h2 className="text-2xl font-black">Открытые комнаты</h2><span className="text-token text-sm">● {rooms.length} доступны</span></div><div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">{rooms.map(room=>{const c=CASES.find(x=>x.id===room.caseId);return <div className="glass p-5" key={room.id}><div className="flex items-center gap-3"><div className="rounded-xl bg-sky-300/10 text-3xl p-3">{room.icon}</div><div><h3 className="font-black">{room.host}</h3><p className="caption text-xs">Тренировочная комната</p></div></div><div className="grid grid-cols-2 gap-3 my-5"><div className="bg-slate-800/60 rounded-xl p-3"><p className="caption text-xs">Бюджет набора</p><p className="font-extrabold text-cyan-200">{fmt(room.budget)} BC</p></div><div className="bg-slate-800/60 rounded-xl p-3"><p className="caption text-xs">Кейсы</p><p className="font-extrabold">{room.count} шт.</p></div></div><p className="caption mb-4">{c.name} · {fmt(c.price)} BC за кейс</p><button className="cta w-full" onClick={()=>onMatch({...room,host:name,opponent:room.host===name?'Frost Bot':room.host})}>В тренировку</button></div>})}</div>
    <AnimatePresence>{open&&<Modal onClose={()=>setOpen(false)}><span className="text-cyan-200 text-xs tracking-[.2em]">CREATE ROOM</span><h2 className="text-2xl font-black mt-2">Создать комнату</h2><p className="caption mt-2">Бюджет ограничивает набор кейсов, валюта не списывается.</p><div className="mt-6"><div className="flex justify-between mb-3"><label htmlFor="budget">Бюджет</label><strong className="text-cyan-200">{fmt(budget)} BC</strong></div><input id="budget" type="range" min="100" max="5000" step="50" value={budget} onChange={e=>setBudget(Number(e.target.value))} className="w-full accent-cyan-300"/></div><label className="block mt-5 mb-2">Кейс для игры</label><select className="ghost w-full" value={caseId} onChange={e=>setCaseId(e.target.value)}>{CASES.map(c=><option key={c.id} value={c.id}>{c.name} — {fmt(c.price)} BC</option>)}</select><label className="block mt-5 mb-2">Количество кейсов</label><div className="grid grid-cols-3 gap-3">{[1,3,5].map(n=><button key={n} onClick={()=>setCount(n)} className={`rounded-xl py-3 border ${count===n?'border-cyan-300 bg-cyan-300/20 text-cyan-100':'border-white/10 bg-slate-900/50'}`}>{n}</button>)}</div><div className="flex justify-between mt-5 text-sm"><span className="text-slate-400">Стоимость набора</span><span className={total>budget?'text-rose-300':'text-token'}>{fmt(total)} / {fmt(budget)} BC</span></div><button className="cta w-full mt-5" disabled={total>budget} onClick={create}>В бой</button>{total>budget&&<p className="text-rose-300 text-xs mt-2">Увеличь бюджет или сократи число кейсов.</p>}</Modal>}</AnimatePresence>
  </motion.div>;
}
function makeDrops(room, round, side) {
  const base=room.id%SKINS.length;
  return SKINS[(base + round*3 + side*2 + (room.count===5?1:0))%SKINS.length];
}
function RouletteLane({ skin, seed, running, resetKey, onComplete, label }) {
  const reduced=useReducedMotion();
  const ref=useRef(null);
  const [width,setWidth]=useState(500);
  useEffect(()=>{const el=ref.current;if(!el)return;if(typeof ResizeObserver==='undefined'){setWidth(el.clientWidth);return}const obs=new ResizeObserver(()=>setWidth(el.clientWidth));obs.observe(el);setWidth(el.clientWidth);return()=>obs.disconnect()},[]);
  const cells=useMemo(()=>Array.from({length:36},(_,i)=>i===29?skin:SKINS[(seed+i*3)%SKINS.length]),[skin,seed]);
  return <div><p className="text-xs text-slate-400 mb-2">{label}</p><div ref={ref} className="relative rounded-xl bg-[#081321] border border-cyan-100/15 overflow-hidden"><div className="absolute z-10 top-0 bottom-0 left-1/2 w-1 bg-cyan-200 shadow-ice"/><motion.div key={resetKey} initial={{x:0}} animate={{x:running ? -(29*140+65-width/2) : 0}} transition={{duration:reduced?.1:3.5,ease:[.12,.7,.13,1]}} onAnimationComplete={()=>{if(running)onComplete()}} className="py-3 flex gap-[10px]">{cells.map((s,i)=><SkinTile key={i} compact skin={s}/>)}</motion.div></div></div>;
}
function MatchScreen({ room, onBack, name }) {
  const [round,setRound]=useState(0);
  const [running,setRunning]=useState(false);
  const [completed,setCompleted]=useState(false);
  const [totalA,setTotalA]=useState(0);
  const [totalB,setTotalB]=useState(0);
  const [history,setHistory]=useState([]);
  const [laneDone,setLaneDone]=useState([false,false]);
  const activeRef=useRef(false);
  const a=makeDrops(room,round,0),b=makeDrops(room,round,1);
  const finished=history.length===room.count;
  const winner=totalA===totalB?'Ничья':totalA>totalB?name:room.opponent;
  const start=()=>{if(running||finished)return;activeRef.current=true;setLaneDone([false,false]);setCompleted(false);setRunning(true)};
  useEffect(()=>{
    if(!running||!laneDone.every(Boolean)||!activeRef.current)return;
    activeRef.current=false;
    const updated=[...history,{a,b}];
    setHistory(updated);setTotalA(v=>v+a.value);setTotalB(v=>v+b.value);setRunning(false);setCompleted(true);
  },[laneDone,running,history,a,b]);
  const finishLane=i=>setLaneDone(prev=>prev[i]?prev:prev.map((v,j)=>j===i?true:v));
  return <motion.div {...rise}><button className="ghost mb-5" onClick={onBack} disabled={running}>← К лобби</button><div className="glass p-5 md:p-7"><div className="text-center text-cyan-200 tracking-[.2em] text-xs font-extrabold">FROST ARENA · {CASES.find(c=>c.id===room.caseId)?.name}</div><h1 className="text-center text-2xl font-black mt-3">РАУНД {Math.min(round+1,room.count)} / {room.count}</h1><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 md:gap-6 mt-7"><div className="text-center"><div className="text-4xl">🧑‍🚀</div><h2 className="font-black mt-2 truncate">{name}</h2><p className="font-extrabold text-cyan-200">{fmt(totalA)} BC</p></div><motion.div animate={{textShadow:['0 0 8px #7dd3fc','0 0 24px #7dd3fc','0 0 8px #7dd3fc']}} transition={{duration:1.5,repeat:Infinity}} className="text-4xl md:text-6xl font-black italic text-sky-200">VS</motion.div><div className="text-center"><div className="text-4xl">🤖</div><h2 className="font-black mt-2 truncate">{room.opponent}</h2><p className="font-extrabold text-cyan-200">{fmt(totalB)} BC</p></div></div><div className="space-y-5 mt-8"><RouletteLane skin={a} seed={room.id%8+round} running={running} resetKey={`${round}-a`} label={name} onComplete={()=>finishLane(0)}/><RouletteLane skin={b} seed={room.id%8+round+2} running={running} resetKey={`${round}-b`} label={room.opponent} onComplete={()=>finishLane(1)}/></div><div className="flex justify-center mt-7">{!finished&&<button className="cta" disabled={running} onClick={()=>{if(completed){setRound(r=>r+1);setCompleted(false);setLaneDone([false,false])}else start()}}>{running?'Рулетки крутятся...':completed?'Следующий раунд →':`Начать раунд ${round+1}`}</button>}</div>{completed&&<p className="text-center text-sm text-token mt-4">Раунд завершён: {a.name} (+{a.value}) / {b.name} (+{b.value})</p>}
    <AnimatePresence>{finished&&<motion.div initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} className="relative mt-8 rounded-2xl border border-amber-300/30 bg-gradient-to-b from-amber-300/15 to-transparent text-center p-7 shadow-[0_0_40px_#fbbf2430]"><Trophy size={50} className="text-amber-300 mx-auto"/><h2 className="text-4xl text-amber-200 font-black tracking-widest mt-3">{winner==='Ничья'?'DRAW':'WINNER'}</h2><p className="text-xl font-bold mt-2">{winner}</p><p className="caption mt-3">Итоги: {fmt(totalA)} BC vs {fmt(totalB)} BC</p><p className="caption mt-2">Результат демонстрационный. Скины и баланс не передаются.</p><button className="ghost mt-5" onClick={onBack}>Вернуться в лобби</button></motion.div>}</AnimatePresence></div></motion.div>;
}
function UpgradesPage({ level,setLevel }) {return <motion.div {...rise} className="glass p-10 text-center"><Shield size={60} className="text-cyan-200 mx-auto"/><h1 className="text-3xl font-black mt-4">ICE LAB</h1><p className="caption mt-2">Гарантированное тренировочное улучшение коллекции.</p><h2 className="text-2xl text-cyan-200 font-black mt-8">Уровень {level}</h2><button className="cta mt-5" onClick={()=>setLevel(n=>n+1)}>Повысить уровень бесплатно</button></motion.div>}
function ProfilePage({ name,setName,bc,tokens,collection }) {return <motion.div {...rise}><div className="glass p-7"><div className="flex items-center gap-4"><div className="text-5xl">🧑‍🚀</div><div><h1 className="text-3xl font-black">Мой профиль</h1><p className="caption">Демо-профиль B-SITE</p></div></div><label className="block caption mt-7 mb-2">Никнейм</label><input maxLength={24} value={name} onChange={e=>setName(e.target.value)} className="ghost w-full max-w-sm"/><div className="grid sm:grid-cols-2 gap-4 mt-6"><div className="glass p-5 flex items-center gap-3"><Diamond className="text-blue-400"/> <span className="font-black">{fmt(bc)} BC</span></div><div className="glass p-5 flex items-center gap-3"><Gem className="text-token"/> <span className="font-black text-token">{fmt(tokens)} Tokens</span></div></div></div><h2 className="font-black text-2xl my-6">Коллекция · {collection.length}</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{collection.map((i,k)=><SkinTile key={k} skin={SKINS[i]}/>)}</div></motion.div>}
function App() {
  const [page,setPage]=useState('home');
  const [bc]=useState(10000);
  const [tokens,setTokens]=useState(()=>{try{return Math.max(0,Number(localStorage.getItem('bsite-tokens-v1'))||0)}catch{return 0}});
  const [quiz,setQuiz]=useState(loadQuiz);
  const [name,setName]=useState('Kovak');
  const [collection,setCollection]=useState([0,1,2,3,4,5]);
  const [level,setLevel]=useState(1);
  const [selectedCase,setSelectedCase]=useState(null);
  const [room,setRoom]=useState(null);
  useEffect(()=>{try{localStorage.setItem('bsite-quiz-v1',JSON.stringify(quiz))}catch(e){console.warn('Storage unavailable',e)}},[quiz]);
  useEffect(()=>{try{localStorage.setItem('bsite-tokens-v1',String(tokens))}catch(e){console.warn('Storage unavailable',e)}},[tokens]);
  const navigate=p=>{setSelectedCase(null);setRoom(null);setPage(p);window.scrollTo({top:0,behavior:'smooth'})};
  const openCase=c=>{setSelectedCase(c);setPage('cases');window.scrollTo({top:0,behavior:'smooth'})};
  const startMatch=r=>{setRoom(r);setPage('duels');window.scrollTo({top:0,behavior:'smooth'})};
  return <div className="relative min-h-screen"><SnowBackdrop/><Header page={page} onNavigate={navigate} bc={bc} tokens={tokens} name={name}/><main className="relative z-10 mx-auto max-w-7xl px-4 py-8 pb-20"><AnimatePresence mode="wait">{page==='home'?<HomePage key="home" onNavigate={navigate} onCase={openCase}/>:page==='cases'?(selectedCase?<CaseDetail key={selectedCase.id} chosen={selectedCase} onBack={()=>setSelectedCase(null)} collection={collection} addSkin={i=>setCollection(prev=>prev.includes(i)?prev:[...prev,i])}/>:<CasesPage key="cases" onCase={openCase}/>):page==='quizzes'?<QuizPage key="quizzes" quiz={quiz} setQuiz={setQuiz} tokens={tokens} setTokens={setTokens}/>:page==='duels'?(room?<MatchScreen key={room.id} room={room} name={name} onBack={()=>setRoom(null)}/>:<DuelsLobby key="duels" onMatch={startMatch} name={name}/>):page==='upgrades'?<UpgradesPage key="upgrades" level={level} setLevel={setLevel}/>:<ProfilePage key="profile" name={name} setName={setName} bc={bc} tokens={tokens} collection={collection}/>}</AnimatePresence></main><footer className="relative z-10 border-t border-sky-100/10 text-center caption py-6">B-SITE · Frost Season 2027 · Демонстрация без реальных платежей и ставок</footer></div>;
}
export default App;
