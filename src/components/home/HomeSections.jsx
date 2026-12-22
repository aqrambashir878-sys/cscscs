import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Clock3, Gem, Gift, ShieldCheck, Shuffle, Snowflake, Swords, Users } from 'lucide-react';
import { CASES } from '../../data';
import CaseIllustration from '../CaseIllustration';
import Modal from '../Modal';
import { fmt } from '../../utils/format';

const ease = [.23, 1, .32, 1];
const slides = [
  { id: 'winter', title: ['Зимние кейсы', 'B-SITE.'], description: 'Коллекции CS2, дуэли и ежедневные опросы. Найди свой кейс в зимней подборке.', action: 'Каталог кейсов', route: 'cases', caseId: 'snow', color: '#69e2ff', Icon: Snowflake },
  { id: 'duels', title: ['Две дорожки.', 'Одна дуэль.'], description: 'Две дорожки, один набор кейсов. Выбирай тренировку или создай комнату для дуэли.', action: 'Перейти к дуэлям', route: 'duels', caseId: 'inferno', color: '#ff8a3d', Icon: Swords },
  { id: 'quizzes', title: ['Знаешь CS2?', 'Проверь себя.'], description: 'Пять вопросов каждый день. Четыре правильных ответа — и награда в два жетона твоя.', action: 'Пройти опрос', route: 'quizzes', caseId: 'neon', color: '#adf75a', Icon: Gem },
];

export function useHomeClock() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    let timer;
    function sync() {
      clearInterval(timer);
      setNow(Date.now());
      if (!document.hidden) timer = setInterval(() => setNow(Date.now()), 1000);
    }
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', sync); };
  }, []);
  return now;
}

export function Countdown({ deadline, now, compact = false }) {
  const seconds = Math.max(0, Math.floor((deadline - now) / 1000));
  const parts = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  const labels = ['дн', 'ч', 'мин', 'сек'];
  return <div className={`countdown ${compact ? 'countdown--compact' : ''}`} role="timer" aria-live="off"
    aria-label={`Осталось ${parts[0]} дней ${parts[1]} часов ${parts[2]} минут ${parts[3]} секунд`}>
    {parts.map((value, i) => <span className="countdown-part" key={labels[i]}><strong>{String(value).padStart(2, '0')}</strong><span>{labels[i]}</span></span>)}
  </div>;
}

function nextMidnight(now) { const date = new Date(now); date.setHours(24, 0, 0, 0); return date.getTime(); }
function winterDeadline(now) { const date = new Date(new Date(now).getFullYear(), 0, 15, 23, 59, 59); if (date.getTime() <= now) date.setFullYear(date.getFullYear() + 1); return date.getTime(); }

export function PromoBanner({ onNavigate, now }) {
  const [active, setActive] = useState(0);
  const [seasonEndsAt] = useState(() => winterDeadline(Date.now()));
  const reduced = useReducedMotion();
  const pointer = useRef(null);
  const slide = slides[active];
  const art = CASES.find(item => item.id === slide.caseId);
  const Icon = slide.Icon;
  const change = direction => setActive(index => (index + direction + slides.length) % slides.length);

  return <section className="promo-banner" aria-label="Предложения B-SITE" aria-roledescription="карусель" style={{ '--promo-accent': slide.color }}
    onPointerDown={event => {
      if (event.pointerType === 'mouse' || pointer.current || event.target.closest('button, a, input')) return;
      pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerUp={event => {
      if (!pointer.current || pointer.current.id !== event.pointerId) return;
      const dx = event.clientX - pointer.current.x, dy = event.clientY - pointer.current.y;
      pointer.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) change(dx > 0 ? -1 : 1);
    }} onPointerCancel={() => { pointer.current = null; }}>
    <div className="promo-ambient" aria-hidden="true" />
    <div className="promo-rail" aria-hidden="true"><span /><span /><span /></div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div className="promo-content" key={slide.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ type: 'tween', duration: reduced ? 0 : .16, ease }}>
        <div className="promo-copy">
          <h1>{slide.title[0]}<br /><span>{slide.title[1]}</span></h1>
          <p>{slide.description}</p>
          <button className="cta" type="button" onClick={() => onNavigate(slide.route)}>{slide.action}<ArrowUpRight size={18} aria-hidden="true" /></button>
        </div>
        <div className="promo-art" aria-hidden="true">
          <span className="promo-word">FROST</span>
          <div className="promo-orbit"><Icon strokeWidth={1} /></div>
          <div className="promo-case"><CaseIllustration caseData={art} /></div>
          <span className="promo-art-tag"><Icon size={15} />{slide.id === 'quizzes' ? '2 жетона за опрос' : slide.id === 'duels' ? 'Формат 1 × 1' : `${CASES.length} кейсов в каталоге`}</span>
        </div>
      </motion.div>
    </AnimatePresence>
    <div className="promo-bottom">
      <div className="promo-timer"><Clock3 size={16} aria-hidden="true" /><span>{slide.id === 'quizzes' ? 'Новые вопросы через' : 'Демо-сезон'}</span><Countdown compact deadline={slide.id === 'quizzes' ? nextMidnight(now) : seasonEndsAt} now={now} /></div>
      <div className="carousel-controls">
        <button type="button" className="carousel-arrow" aria-label="Предыдущий баннер" onClick={() => change(-1)}><ChevronLeft size={18} aria-hidden="true" /></button>
        <div className="carousel-dots">{slides.map((item, index) => <button key={item.id} type="button" aria-label={`Баннер ${index + 1}: ${item.action}`} aria-pressed={active === index} onClick={() => setActive(index)}><span className={active === index ? 'is-active' : ''} /></button>)}</div>
        <button type="button" className="carousel-arrow" aria-label="Следующий баннер" onClick={() => change(1)}><ChevronRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  </section>;
}

export function RandomCasePanel({ onCase }) {
  const [selected, setSelected] = useState(() => CASES.find(item => item.id === 'frost') ?? CASES[0]);
  const [picked, setPicked] = useState(false);
  const reduced = useReducedMotion();
  function choose() {
    const candidates = CASES.filter(item => item.id !== selected.id);
    if (!candidates.length) return;
    setSelected(candidates[Math.floor(Math.random() * candidates.length)]);
    setPicked(true);
  }
  return <section className="random-panel glass" aria-labelledby="random-case-title">
    <div className="random-heading"><Shuffle size={19} aria-hidden="true" /><h2 id="random-case-title">Случайный кейс</h2><span className="random-mark" aria-hidden="true">?</span></div>
    <p className="random-description">Не знаешь, с чего начать? Подберём один из каталога.</p>
    <div className="random-stage">
      <span className="random-stage-tick" aria-hidden="true" />
      <AnimatePresence mode="wait" initial={false}><motion.div key={selected.id} initial={{ opacity: 0, x: reduced ? 0 : 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ type: 'tween', duration: reduced ? 0 : .16, ease }}><CaseIllustration caseData={selected} /></motion.div></AnimatePresence>
    </div>
    <div className="random-result" aria-live="polite" aria-atomic="true"><strong>{selected.name}</strong><span>{fmt(selected.price)} ₽</span><span className="sr-only">{picked ? 'Кейс выбран. Открытие на странице кейса.' : 'Предложенный кейс.'}</span></div>
    <div className="random-actions"><button type="button" className="ghost" onClick={choose}><Shuffle size={16} aria-hidden="true" />Подобрать кейс</button><button type="button" className="random-open" onClick={() => onCase(selected)} aria-label={`Посмотреть кейс ${selected.name}`}><ArrowUpRight size={20} aria-hidden="true" /></button></div>
    <p className="random-note">Выбор бесплатный. Открытие — на странице кейса.</p>
  </section>;
}

function eventDeadline(now, days) {
  const date = new Date(now); date.setHours(21, 0, 0, 0); date.setDate(date.getDate() + days);
  if (date.getTime() <= now) date.setDate(date.getDate() + 1);
  return date.getTime();
}

export function SeasonEvents({ now }) {
  const [events, setEvents] = useState(() => [
    { id: 'snow-meet', title: 'Ледяной разлом', subtitle: 'Зимний розыгрыш', caseId: 'snow', participants: 128, deadline: eventDeadline(Date.now(), 0), joined: false, color: '#69e2ff' },
    { id: 'neon-meet', title: 'Кибер-синдикат', subtitle: 'Событие сообщества', caseId: 'neon', participants: 356, deadline: eventDeadline(Date.now(), 2), joined: false, color: '#adf75a' },
  ]);
  const [selectedId, setSelectedId] = useState(null);
  const selected = events.find(event => event.id === selectedId);
  function join() {
    setEvents(current => current.map(event => event.id === selectedId && !event.joined && event.deadline > Date.now() ? { ...event, joined: true, participants: event.participants + 1 } : event));
  }
  return <section className="home-events" aria-labelledby="events-title">
    <div className="section-heading"><h2 id="events-title"><Gift size={21} aria-hidden="true" />События сезона</h2><span className="demo-label">Демо-события</span></div>
    <div className="event-grid">
      {events.map(event => {
        const expired = event.deadline <= now;
        return <article className="season-event glass" key={event.id} style={{ '--event-color': event.color }}>
          <div className="event-copy"><p className="event-kind">{event.subtitle}</p><h3>{event.title}</h3>
            <div className="event-participants"><Users size={14} aria-hidden="true" />{fmt(event.participants)} участников<span>· демо</span></div>
            {expired ? <p className="event-expired">Демо-событие завершено</p> : <Countdown deadline={event.deadline} now={now} compact />}
            <button type="button" className="event-action" onClick={() => setSelectedId(event.id)}>{event.joined ? <><Check size={15} aria-hidden="true" />Участие отмечено</> : <>О событии<ArrowRight size={16} aria-hidden="true" /></>}</button>
          </div>
          <div className="event-art" aria-hidden="true"><CaseIllustration caseData={CASES.find(item => item.id === event.caseId)} /></div>
        </article>;
      })}
    </div>
    <AnimatePresence>{selected && <Modal title={selected.title} onClose={() => setSelectedId(null)}>
      <Gift size={28} className="text-frost" aria-hidden="true" /><h2 className="mt-4 text-2xl font-bold">{selected.title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">Это демо-событие: призы и награды не начисляются. Число участников показано для примера. Здесь можно отметить участие для текущего просмотра.</p>
      <div className="my-5"><Countdown deadline={selected.deadline} now={now} /></div>
      <button type="button" className="cta w-full" disabled={selected.joined || selected.deadline <= now} onClick={join}>
        {selected.joined ? <><Check size={17} aria-hidden="true" />Участие отмечено</> : selected.deadline <= now ? 'Событие завершено' : 'Отметить демо-участие'}
      </button>
      {selected.joined && <p role="status" className="mt-3 text-sm text-token">Готово. Игровой баланс и инвентарь не изменились.</p>}
    </Modal>}</AnimatePresence>
  </section>;
}

export function TrustStrip({ onNavigate }) {
  return <section className="trust-strip" aria-label="Как устроен B-SITE">
    <div><ShieldCheck size={22} aria-hidden="true" /><span><strong>Состав перед открытием</strong><span>Предметы и шансы — на странице кейса</span></span></div>
    <div><Gem size={22} aria-hidden="true" /><span><strong>Твоя коллекция</strong><span>Баланс и инвентарь загружаются с сервера</span></span></div>
    <button type="button" onClick={() => onNavigate('support')}><Snowflake size={22} aria-hidden="true" /><span><strong>Есть вопрос?</strong><span>Открыть форму поддержки</span></span><ArrowUpRight size={18} aria-hidden="true" /></button>
  </section>;
}
