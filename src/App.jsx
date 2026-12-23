import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Snowflake } from 'lucide-react';
import { QUESTIONS } from './data';
import AuthModal from './components/AuthModal';
import DepositModal from './components/DepositModal';
import ProfileSkeleton from './components/ProfileSkeleton';
import { useSoundUnlock } from './hooks/useSound';
import Footer from './components/Footer';
import Header from './components/Header';
import LiveDrops from './components/LiveDrops';
import SnowBackdrop from './components/SnowBackdrop';
import CaseDetail from './pages/CaseDetail';
import CasesPage from './pages/CasesPage';
import DuelsPage from './pages/DuelsPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import PublicProfilePage from './pages/PublicProfilePage';
import SupportPage from './pages/SupportPage';
import QuizzesPage from './pages/QuizzesPage';
import UpgradesPage from './pages/UpgradesPage';
import { ApiError, createDuel, getMe, openCase, sellAllSkins, sellSkin } from './utils/api';
import { dayKey, rise } from './utils/format';
import { getToken, removeToken, saveToken } from './utils/profile';
import { pickQuestions } from './utils/random';
import { normalizeSkin } from './utils/skin';

function toAmount(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) return null;
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : null;
}

function readServerProfile(data) {
  const account = data;
  const name = account.username;
  if (typeof name !== 'string' || !name.trim()) {
    throw new ApiError('Сервер не вернул имя пользователя.');
  }
  return {
    id: account.id ?? name,
    name,
    bestDropId: account.bestDropId ?? null,
    favoriteCase: account.favoriteCase ?? null,
    tradeUrl: account.tradeUrl ?? '',
    bc: toAmount(account.bc),
    tokens: toAmount(account.tokens),
    inventoryAvailable: Array.isArray(account.inventory),
    inventoryCount: Array.isArray(account.inventory) ? account.inventory.length : null,
    inventoryValue: Array.isArray(account.inventory) && account.inventory.every(item => {
      const value = item?.skin?.value;
      return value != null && Number.isFinite(Number(value));
    })
      ? account.inventory.reduce((sum, item) => sum + Number(item.skin.value), 0)
      : null,
    inventory: Array.isArray(account.inventory)
      ? account.inventory.flatMap(item => {
        const skin = normalizeSkin(item?.skin);
        if (!skin) return [];
        const rawValue = item.skin.value;
        const value = rawValue != null && Number.isFinite(Number(rawValue)) ? Number(rawValue) : null;
        return [{ id: item.id ?? null, skin, value }];
      }) : [],
  };
}

function favoritesStorageKey(profileId) {
  return `bsite-favorite-cases:${profileId}`;
}

function readFavoriteCases(profileId) {
  try {
    const saved = JSON.parse(localStorage.getItem(favoritesStorageKey(profileId)) ?? '[]');
    return Array.isArray(saved) ? saved.filter(id => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function newQuiz(date = dayKey()) {
  const ids = pickQuestions(QUESTIONS.map((_, index) => index), 5);
  return { date, ids, answers: [], selected: null };
}

function AccountSite({ profile, token, balancePending, onOpenCase, onCreateDuel, onDuelWin, onSell, onRewardClaimed, onTradeUrlSaved, onSessionExpired, onLogout }) {
  const [page, setPage] = useState(() => window.location.hash === '#support' ? 'support' : 'home');
  const [depositOpen, setDepositOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [casePresentationProfile, setCasePresentationProfile] = useState(null);
  const [viewedUserId, setViewedUserId] = useState(null);
  const [room, setRoom] = useState(null);
  const refreshedRoom = useRef(null);
  const [favorites, setFavorites] = useState(() => readFavoriteCases(profile.id));
  const [level, setLevel] = useState(1);
  const [quiz, setQuiz] = useState(newQuiz);
  const quizClaims = useRef(new Map());
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    try {
      localStorage.setItem(favoritesStorageKey(profile.id), JSON.stringify(favorites));
    } catch {
      // Favorites remain available for the current session when storage is disabled.
    }
  }, [favorites, profile.id]);

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  async function syncWinningDuel() {
    if (!room?.server || !room.userWon || refreshedRoom.current === room) return;
    refreshedRoom.current = room;
    try {
      await onDuelWin();
    } catch (failure) {
      if (refreshedRoom.current === room) refreshedRoom.current = null;
      throw failure;
    }
  }

  function navigate(nextPage) {
    setCasePresentationProfile(null);
    void syncWinningDuel().catch(() => {});
    setViewedUserId(null);
    setSelectedCase(null);
    setRoom(null);
    setPage(nextPage);
    scrollTop();
  }

  function viewUser(userId) {
    if (userId == null || String(userId).trim() === '') {
      window.alert('Профиль игрока недоступен.');
      return;
    }
    void syncWinningDuel().catch(() => {});
    setCasePresentationProfile(null);
    setViewedUserId(userId);
    scrollTop();
  }

  function closeViewedUser() {
    setViewedUserId(null);
    scrollTop();
  }

  function openCase(item) {
    navigate('cases');
    setSelectedCase(item);
  }

  function openMatch(match) {
    setRoom(match);
    scrollTop();
  }

  function cardProps(item) {
    return {
      caseData: item,
      profile,
      onOpen: () => openCase(item),
      isFavorite: favorites.includes(item.id),
      onFavorite: () => setFavorites(current => current.includes(item.id)
        ? current.filter(id => id !== item.id) : [...current, item.id]),
    };
  }

  async function openCasePresentation(caseId, count) {
    setCasePresentationProfile(profile);
    try {
      const result = await onOpenCase(caseId, count);
      if (!result) setCasePresentationProfile(null);
      return result;
    } catch (failure) {
      setCasePresentationProfile(null);
      throw failure;
    }
  }

  const presentedProfile = page === 'cases' && selectedCase && viewedUserId == null
    ? casePresentationProfile ?? profile : profile;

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
  home: <HomePage
  key="home"
  cardProps={cardProps}
  onNavigate={navigate}
  onCase={openCase}
/>,
    cases: selectedCase
      ? <CaseDetail key={selectedCase.id} chosen={selectedCase} pending={balancePending} balance={presentedProfile.bc}
          onBack={() => setSelectedCase(null)} onOpen={openCasePresentation}
          onVisualComplete={() => setCasePresentationProfile(null)} />
      : <CasesPage key="cases" cardProps={cardProps} />,
    duels: <DuelsPage key="duels" room={room} name={profile.name} balance={profile.bc}
      pending={balancePending} onMatch={openMatch} onCreateDuel={onCreateDuel} onDuelWin={syncWinningDuel} />,
    upgrades: <UpgradesPage key="upgrades" level={level} setLevel={setLevel} />,
    quizzes: <QuizzesPage key="quizzes" quiz={quiz} onAnswer={saveAnswer}
      onNext={(date, id) => saveAnswer(date, id, null, true)} onNewDay={resetQuiz}
      accountId={profile.id} claims={quizClaims} onRewardClaimed={onRewardClaimed} onSessionExpired={onSessionExpired} />,
    support: <SupportPage key="support" onHome={() => navigate('home')} />,
    profile: <ProfilePage key="profile" profile={profile} token={token} pending={balancePending} onSell={onSell}
      onTradeUrlSaved={onTradeUrlSaved} onSessionExpired={onSessionExpired} />,
  };

  return <>
    <Header page={page} profile={presentedProfile} onNavigate={navigate} onViewUser={viewUser}
      onLogout={onLogout} onDeposit={() => setDepositOpen(true)} />
    <LiveDrops onViewUser={viewUser} onCase={openCase} holdUpdates={Boolean(casePresentationProfile)} />
    <main id="main-content" tabIndex={-1} className={page === 'home'
      ? 'site-main site-main-home'
      : 'site-main relative z-10 mx-auto max-w-7xl px-4 py-8 pb-16'}>
      <AnimatePresence mode="wait">
        {viewedUserId != null
          ? <PublicProfilePage key={`public-profile-${viewedUserId}`} userId={viewedUserId} onBack={closeViewedUser} />
          : screens[page]}
      </AnimatePresence>
    </main>
    <Footer compact={page === 'home'} onSupport={() => navigate('support')} />
    <AnimatePresence>
      {depositOpen && <DepositModal onClose={() => setDepositOpen(false)} onSupport={() => {
        setDepositOpen(false);
        navigate('support');
      }} />}
    </AnimatePresence>
  </>;
}

export default function App() {
  useSoundUnlock();
  const [token, setToken] = useState(() => {
    try { return getToken(); } catch { return null; }
  });
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [expired, setExpired] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [balancePending, setBalancePending] = useState(false);
  const balanceRequest = useRef(null);

  function beginBalanceRequest() {
    let finish;
    balanceRequest.current = new Promise(resolve => { finish = resolve; });
    setBalancePending(true);
    return () => {
      balanceRequest.current = null;
      setBalancePending(false);
      finish();
    };
  }

  const expireSession = useCallback(() => {
    removeToken();
    setProfile(null);
    setToken(null);
    setExpired(true);
  }, []);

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
          expireSession();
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
  }, [token, attempt, expireSession]);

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

  async function openServerCase(caseId, count = 1) {
    if (!token || balanceRequest.current) return null;
    const release = beginBalanceRequest();
    try {
      const result = await openCase(caseId, token, count);
      const bc = toAmount(result.balance ?? result.newBalance);
      const rawDrops = Array.isArray(result.skins) ? result.skins
        : Array.isArray(result.drops) ? result.drops
        : result.skin != null ? [result.skin] : [];
      const skins = rawDrops.map(drop => normalizeSkin(drop?.skin ?? drop)).filter(Boolean);
      setProfile(current => current && {
        ...current,
        bc: bc ?? current.bc,
      });

      let inventoryStale = false;
      try {
        const updated = await getMe(token);
        setProfile(readServerProfile(updated));
      } catch (failure) {
        if (failure.status === 401) {
          expireSession();
          return null;
        }
        inventoryStale = true;
      }
      if (!skins.length) throw new ApiError('Сервер подтвердил открытие, но не вернул предметы. Проверьте коллекцию перед повторным открытием.');
      const warning = skins.length !== count || skins.length !== rawDrops.length
        ? `Запрошено кейсов: ${count}. Сервер вернул предметов: ${skins.length}. Проверьте коллекцию; повторный запрос открытия автоматически не отправлялся.`
        : '';
      return { skin: count === 1 && skins.length === 1 ? skins[0] : null, skins, inventoryStale, warning };
    } catch (failure) {
      if (failure.status === 401) {
        expireSession();
        return null;
      }
      throw failure;
    } finally {
      release();
    }
  }

  async function createServerDuel(caseId, count) {
    if (!token || balanceRequest.current) return null;
    const release = beginBalanceRequest();
    try {
      const result = await createDuel(caseId, count, token);
      const bc = toAmount(result.newBalance);
      if (bc != null) setProfile(current => current && { ...current, bc });
      return result;
    } catch (failure) {
      if (failure.status === 401) {
        expireSession();
        return null;
      }
      throw failure;
    } finally {
      release();
    }
  }

  async function refreshDuelProfile() {
    while (balanceRequest.current) await balanceRequest.current;
    if (!token || getToken() !== token) return;
    const release = beginBalanceRequest();
    try {
      const updated = await getMe(token);
      setProfile(readServerProfile(updated));
    } catch (failure) {
      if (failure.status === 401) expireSession();
      else throw failure;
    } finally {
      release();
    }
  }

  async function sellInventory(inventoryId) {
    if (!token || balanceRequest.current) return null;
    const release = beginBalanceRequest();
    const sellAll = inventoryId === undefined;

    try {
      const result = await (sellAll ? sellAllSkins(token) : sellSkin(token, inventoryId));
      const bc = toAmount(result.newBalance);
      setProfile(current => current && {
        ...current,
        bc,
        inventoryCount: current.inventoryCount == null ? null : sellAll
          ? 0 : Math.max(0, current.inventoryCount - Number(current.inventory.some(item => item.id === inventoryId))),
        inventoryValue: current.inventoryValue == null ? null : sellAll
          ? 0 : current.inventoryValue - (current.inventory.find(item => item.id === inventoryId)?.value ?? 0),
        inventory: sellAll ? [] : current.inventory.filter(item => item.id !== inventoryId),
      });
      if (bc != null) return { balanceUpdated: true };

      try {
        const updated = readServerProfile(await getMe(token));
        setProfile(updated);
        return { balanceUpdated: updated.bc != null };
      } catch (failure) {
        if (failure.status === 401) throw failure;
        return { balanceUpdated: false };
      }
    } catch (failure) {
      if (failure.status === 401) {
        expireSession();
        return null;
      }
      throw failure;
    } finally {
      release();
    }
  }

  const updateQuizTokens = useCallback(total => {
    const tokens = toAmount(total);
    if (tokens != null) setProfile(current => current && { ...current, tokens });
  }, []);

  function logout() {
    removeToken();
    window.location.reload();
  }

  const waiting = Boolean(token && !profile && !error);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <SnowBackdrop />
        {profile ? <AccountSite profile={profile} token={token} balancePending={balancePending} onOpenCase={openServerCase}
          onCreateDuel={createServerDuel} onDuelWin={refreshDuelProfile} onSell={sellInventory} onRewardClaimed={updateQuizTokens} onSessionExpired={expireSession}
          onTradeUrlSaved={tradeUrl => setProfile(current => current && { ...current, tradeUrl })} onLogout={logout} /> : <>
          <Header onLogin={!token ? () => setAuthOpen(true) : undefined} />
          <main id="main-content" tabIndex={-1} className="relative z-10 mx-auto grid min-h-[65vh] max-w-3xl place-items-center px-4 py-12">
            <AnimatePresence mode="wait">
              {waiting ? (
                <ProfileSkeleton key="loading" />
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
                  <h1 className="text-balance text-3xl font-black sm:text-5xl">Добро пожаловать на B-SITE</h1>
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
