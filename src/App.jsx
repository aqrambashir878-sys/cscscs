import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Snowflake } from 'lucide-react';
import { QUESTIONS } from './data';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import Header from './components/Header';
import LiveDrops from './components/LiveDrops';
import SnowBackdrop from './components/SnowBackdrop';
import CaseDetail from './pages/CaseDetail';
import CasesPage from './pages/CasesPage';
import DuelsPage from './pages/DuelsPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import QuizzesPage from './pages/QuizzesPage';
import UpgradesPage from './pages/UpgradesPage';
import { ApiError, getMe } from './utils/api';
import { dayKey, rise } from './utils/format';
import { getToken, removeToken, saveToken } from './utils/profile';
import { pickQuestions } from './utils/random';

function toAmount(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) return null;
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : null;
}

function readServerProfile(data) {
  const account = data.user ?? data;
  const name = account.username ?? account.name;
  if (typeof name !== 'string' || !name.trim()) {
    throw new ApiError('Сервер не вернул имя пользователя.');
  }
  return {
    name,
    bc: toAmount(account.bc ?? account.balance ?? account.balance_bc),
    tokens: toAmount(account.tokens ?? account.token_balance),
    collection: Array.isArray(account.collection) ? account.collection : null,
  };
}

function newQuiz(date = dayKey()) {
  const ids = pickQuestions(QUESTIONS.map((_, index) => index), 5);
  return { date, ids, answers: [], selected: null };
}

function AccountSite({ profile, onLogout }) {
  const [page, setPage] = useState('home');
  const [selectedCase, setSelectedCase] = useState(null);
  const [room, setRoom] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [opened, setOpened] = useState({});
  const [level, setLevel] = useState(1);
  const [quiz, setQuiz] = useState(newQuiz);
  const reducedMotion = useReducedMotion();

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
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

  function cardProps(item) {
    return {
      caseData: item,
      opened: opened[item.id],
      onOpen: () => openCase(item),
      isFavorite: favorites.includes(item.id),
      onFavorite: () => setFavorites(current => current.includes(item.id)
        ? current.filter(id => id !== item.id) : [...current, item.id]),
    };
  }

  const resetQuiz = useCallback(date => {
    setQuiz(current => current.date === date ? current : newQuiz(date));
  }, []);

  function saveAnswer(date, questionId, option, advance = false) {
    setQuiz(current => {
      if (date !== dayKey() || date !== current.date || current.ids[current.answers.length] !== questionId) return current;
      if (advance) {
        if (current.selected === null) return current;
        return { ...current, selected: null,
          answers: [...current.answers, current.selected === QUESTIONS[questionId].correct] };
      }
      return current.selected === null ? { ...current, selected: option } : current;
    });
  }

  const screens = {
    home: <HomePage key="home" cardProps={cardProps} onNavigate={navigate} />,
    cases: selectedCase
      ? <CaseDetail key={selectedCase.id} chosen={selectedCase} opened={opened[selectedCase.id] ?? 0}
          onBack={() => setSelectedCase(null)}
          onOpen={() => setOpened(current => ({ ...current, [selectedCase.id]: (current[selectedCase.id] ?? 0) + 1 }))} />
      : <CasesPage key="cases" cardProps={cardProps} />,
    duels: <DuelsPage key="duels" room={room} name={profile.name} onMatch={openMatch} />,
    upgrades: <UpgradesPage key="upgrades" level={level} setLevel={setLevel} />,
    quizzes: <QuizzesPage key="quizzes" quiz={quiz} onAnswer={saveAnswer}
      onNext={(date, id) => saveAnswer(date, id, null, true)} onNewDay={resetQuiz} />,
    profile: <ProfilePage key="profile" profile={profile} />,
  };

  return <>
    <Header page={page} profile={profile} onNavigate={navigate} onLogout={onLogout} />
    <LiveDrops />
    <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 pb-16">
      <AnimatePresence mode="wait">{screens[page]}</AnimatePresence>
    </main>
    <Footer />
  </>;
}

export default function App() {
  const [token, setToken] = useState(() => {
    try { return getToken(); } catch { return null; }
  });
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [expired, setExpired] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort('timeout'), 15000);
    let active = true;

    async function loadProfile() {
      try {
        const data = await getMe(token, controller.signal);
        if (active) setProfile(readServerProfile(data));
      } catch (failure) {
        if (!active) return;
        if (failure.status === 401) {
          removeToken();
          setToken(null);
          setExpired(true);
          return;
        }
        setError(controller.signal.aborted
          ? 'Сервер долго отвечает. Попробуйте ещё раз.'
          : failure.message || 'Не удалось загрузить профиль.');
      } finally {
        clearTimeout(timeout);
      }
    }

    loadProfile();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [token, attempt]);

  function signedIn(nextToken) {
    try {
      saveToken(nextToken);
    } catch {
      throw new Error('Включите хранилище браузера, чтобы сохранить вход.');
    }
    setError('');
    setExpired(false);
    setAuthOpen(false);
    setToken(nextToken);
  }

  function logout() {
    removeToken();
    window.location.reload();
  }

  const waiting = Boolean(token && !profile && !error);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <SnowBackdrop />
        {profile ? <AccountSite profile={profile} onLogout={logout} /> : <>
          <Header onLogin={!token ? () => setAuthOpen(true) : undefined} />
          <main className="relative z-10 mx-auto grid min-h-[65vh] max-w-3xl place-items-center px-4 py-12">
            <AnimatePresence mode="wait">
              {waiting ? (
                <motion.section key="loading" {...rise} className="glass w-full p-10 text-center" role="status">
                  <Snowflake size={46} className="mx-auto text-cyan-200 motion-safe:animate-spin" aria-hidden="true" />
                  <p className="mt-4 font-semibold">Загружаем профиль…</p>
                </motion.section>
              ) : token ? (
                <motion.section key="error" {...rise} className="glass w-full p-8 text-center">
                  <h1 className="text-xl font-black">Профиль недоступен</h1>
                  <p role="alert" className="mt-3 text-rose-300">{error}</p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button className="cta" onClick={() => { setError(''); setAttempt(current => current + 1); }}>Повторить</button>
                    <button className="ghost" onClick={logout}>Выйти</button>
                  </div>
                </motion.section>
              ) : (
                <motion.section key="welcome" {...rise} className="frost-hero glass w-full text-center">
                  <Snowflake size={44} className="mx-auto mb-4 text-cyan-200" aria-hidden="true" />
                  <h1 className="text-3xl font-black sm:text-5xl">Добро пожаловать на B-SITE</h1>
                  {expired && <p role="status" className="mt-4 text-slate-200">Срок сеанса истёк. Войдите снова.</p>}
                  <button className="cta mt-7" onClick={() => setAuthOpen(true)}>Войти / Зарегистрироваться</button>
                </motion.section>
              )}
            </AnimatePresence>
          </main>
        </>}
        <AnimatePresence>
          {authOpen && <AuthModal onClose={() => setAuthOpen(false)} onAuthenticated={signedIn} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
