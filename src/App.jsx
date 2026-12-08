import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { Gift } from 'lucide-react';
import { CASES, QUESTIONS } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import LiveDrops from './components/LiveDrops';
import Modal from './components/Modal';
import SnowBackdrop from './components/SnowBackdrop';
import CaseDetail from './pages/CaseDetail';
import CasesPage from './pages/CasesPage';
import DuelsPage from './pages/DuelsPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import QuizzesPage from './pages/QuizzesPage';
import UpgradesPage from './pages/UpgradesPage';
import { dayKey } from './utils/format';
import { loadProfile, newQuiz, PROFILE_KEY } from './utils/profile';
import { readStorage, writeStorage } from './utils/storage';

const SNOW = CASES.find(item => item.id === 'snow');

export default function App() {
  const [profile, setProfile] = useState(loadProfile);
  const profileRef = useRef(profile);
  const [page, setPage] = useState('home');
  const [selectedCase, setSelectedCase] = useState(null);
  const [room, setRoom] = useState(null);
  const isFirstVisit = profile.welcome === null;
  const reduced = useReducedMotion();

  useEffect(() => {
    if (readStorage(PROFILE_KEY, null) === null) writeStorage(PROFILE_KEY, profileRef.current);
    const sync = event => {
      if (event.key !== PROFILE_KEY || !event.newValue) return;
      profileRef.current = readStorage(PROFILE_KEY, profileRef.current);
      setProfile(profileRef.current);
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const update = useCallback(change => {
    // Баланс и связанный прогресс сохраняются одной записью.
    const current = readStorage(PROFILE_KEY, profileRef.current);
    const next = change(current);
    profileRef.current = next;
    writeStorage(PROFILE_KEY, next);
    setProfile(next);
    return next !== current;
  }, []);

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  }

  function navigate(nextPage) {
    setSelectedCase(null);
    setRoom(null);
    setPage(nextPage);
    scrollTop();
  }

  function openCase(item) {
    setSelectedCase(item);
    setPage('cases');
    scrollTop();
  }

  function openMatch(match) {
    setRoom(match);
    scrollTop();
  }

  function addSkin(id) {
    update(current => current.collection.includes(id) ? current
      : { ...current, collection: [...current.collection, id] });
  }

  function openPreview(id, skinId) {
    const item = CASES.find(candidate => candidate.id === id);
    return update(current => {
      const opened = current.opened[id] ?? 0;
      const useGift = id === SNOW.id && current.gifts > 0;
      if (!useGift && opened >= item.maxSupply) return current;
      const collection = useGift && !current.collection.includes(skinId)
        ? [...current.collection, skinId] : current.collection;
      return {
        ...current,
        collection,
        gifts: current.gifts - Number(useGift),
        opened: { ...current.opened, [id]: Math.min(item.maxSupply, opened + 1) },
      };
    });
  }

  function cardProps(item) {
    return {
      caseData: item,
      opened: profile.opened[item.id],
      onOpen: () => openCase(item),
      isFavorite: profile.favorites.includes(item.id),
      onFavorite: () => update(current => ({
        ...current,
        favorites: current.favorites.includes(item.id)
          ? current.favorites.filter(id => id !== item.id) : [...current.favorites, item.id],
      })),
    };
  }

  function welcome(claim) {
    update(current => current.welcome !== null ? current : {
      ...current, welcome: claim ? 'claimed' : 'dismissed', gifts: current.gifts + Number(claim),
    });
  }

  const resetQuiz = useCallback(date => {
    update(current => current.quiz.date === date ? current : { ...current, quiz: newQuiz(date) });
  }, [update]);

  function saveAnswer(date, questionId, option, advance = false) {
    update(current => {
      const { quiz } = current;
      if (date !== dayKey() || date !== quiz.date || quiz.ids[quiz.answers.length] !== questionId) return current;
      if (advance) {
        if (quiz.selected === null) return current;
        return { ...current, quiz: { ...quiz, selected: null,
          answers: [...quiz.answers, quiz.selected === QUESTIONS[questionId].correct] } };
      }
      if (quiz.selected !== null) return current;
      return { ...current, quiz: { ...quiz, selected: option },
        tokens: current.tokens + Number(option === QUESTIONS[questionId].correct) };
    });
  }

  const screens = {
    home: <HomePage key="home" cardProps={cardProps} onNavigate={navigate} event={profile.event}
      onJoin={() => update(current => current.event.joined || Date.now() >= current.event.deadline ? current
        : { ...current, event: { ...current.event, joined: true, won: Math.random() < 1 / 5 } })}
      onClaim={() => update(current => {
        const { event, collection } = current;
        if (!event.joined || !event.won || event.claimed || Date.now() < event.deadline) return current;
        const id = 'bayonet-doppler';
        return { ...current, event: { ...event, claimed: true },
          collection: collection.includes(id) ? collection : [...collection, id] };
      })} />,
    cases: selectedCase
      ? <CaseDetail key={selectedCase.id} chosen={selectedCase}
          opened={profile.opened[selectedCase.id] ?? 0} gifts={selectedCase.id === SNOW.id ? profile.gifts : 0}
          collection={profile.collection} onBack={() => setSelectedCase(null)} onOpen={openPreview} addSkin={addSkin} />
      : <CasesPage key="cases" cardProps={cardProps} />,
    duels: <DuelsPage key="duels" room={room} name={profile.name || 'Игрок'} onMatch={openMatch} />,
    upgrades: <UpgradesPage key="upgrades" level={profile.level}
      setLevel={change => update(current => ({ ...current, level: change(current.level) }))} />,
    quizzes: <QuizzesPage key="quizzes" quiz={profile.quiz} onAnswer={saveAnswer}
      onNext={(date, id) => saveAnswer(date, id, null, true)} onNewDay={resetQuiz} />,
    profile: <ProfilePage key="profile" profile={profile} giftName={SNOW.name} openGift={() => openCase(SNOW)}
      setName={name => update(current => ({ ...current, name }))}
      redeem={() => update(current => current.promoUsed ? current
        : { ...current, promoUsed: true, bc: current.bc + 500 })} />,
  };

  return <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen">
      <SnowBackdrop />
      <Header page={page} onNavigate={navigate} bc={profile.bc} tokens={profile.tokens} name={profile.name || 'Игрок'} />
      <LiveDrops />
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 pb-16">
        <AnimatePresence mode="wait">{screens[page]}</AnimatePresence>
      </main>
      <Footer />
      <AnimatePresence>
        {isFirstVisit && <Modal onClose={() => welcome(false)}>
          <div className="text-center pt-6">
            <Gift size={42} className="text-cyan-200 mx-auto" />
            <h2 className="text-2xl font-black mt-4">Добро пожаловать!</h2>
            <p className="caption mt-3">Забери бесплатный кейс «{SNOW.name}» в подарок.</p>
            <button className="cta mt-5" onClick={() => welcome(true)}>Забрать кейс</button>
          </div>
        </Modal>}
      </AnimatePresence>
    </div>
  </MotionConfig>;
}
