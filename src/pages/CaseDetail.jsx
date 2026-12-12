import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import CaseIllustration from '../components/CaseIllustration';
import RouletteLane from '../components/RouletteLane';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';

const CASE_SOUND = '/assets/sounds/case-open.mp3';
const AUDIO_START_TIMEOUT = 5000;
const DROP_TAIL_SECONDS = 1.55;
// Основной удар в case-open.mp3 звучит примерно за 1,25 с до конца.
const LANDING_TAIL_SECONDS = 1.25;
const DROP_FADE_SECONDS = 0.22;
const DROP_VOLUME = 0.42;

function dropCue(audio) {
  return Number.isFinite(audio.duration) ? Math.max(0, audio.duration - DROP_TAIL_SECONDS) : Infinity;
}

function softenDrop(run) {
  const { audio } = run;
  function adjustVolume() {
    const elapsed = audio.currentTime - dropCue(audio);
    const progress = Math.min(1, Math.max(0, elapsed / DROP_FADE_SECONDS));
    audio.volume = 1 - (1 - DROP_VOLUME) * progress;
  }

  function tick() {
    adjustVolume();
    if (audio.volume > DROP_VOLUME) run.volumeFrame = requestAnimationFrame(tick);
  }

  audio.ontimeupdate = adjustVolume;
  tick();
}

function stopAudio(run) {
  clearTimeout(run.startTimer);
  cancelAnimationFrame(run.volumeFrame);
  const { audio } = run;
  audio.onended = null;
  audio.onloadedmetadata = null;
  audio.onerror = null;
  audio.onabort = null;
  audio.ontimeupdate = null;
  audio.pause();
  audio.currentTime = 0;
}

export default function CaseDetail({ chosen, pending, onBack, onOpen }) {
  const opening = useRef(null);
  const [spin, setSpin] = useState(null);
  const [error, setError] = useState('');
  const finished = Boolean(spin?.skin && spin.visualEnded && spin.audioEnded);
  const running = Boolean(spin && !finished);
  const totalWeight = chosen.skins.reduce((sum, skin) => sum + 1 / skin.chance, 0);

  useEffect(() => () => {
    const run = opening.current;
    opening.current = null;
    if (run) stopAudio(run);
  }, []);

  async function start() {
    const previous = opening.current;
    if (pending || (previous && !(previous.audioEnded && previous.visualEnded))) return;
    if (previous) stopAudio(previous);

    const audio = new Audio(CASE_SOUND);
    const run = { id: (previous?.id ?? 0) + 1, audio, audioReady: false, audioEnded: false, visualEnded: false };
    opening.current = run;
    setError('');
    setSpin({ id: run.id, audioEnded: false, visualEnded: false });

    function landWhenReady() {
      if (opening.current !== run || !run.audioReady || !run.skin || run.landing) return;
      run.landing = true;
      const landingTime = (run.audioDuration ?? audio.duration) - LANDING_TAIL_SECONDS;
      const secondsLeft = landingTime - audio.currentTime;
      const duration = !run.audioEnded && Number.isFinite(secondsLeft)
        ? Math.max(0.25, secondsLeft)
        : undefined;
      setSpin(current => current?.id === run.id ? { ...current, skin: run.skin, duration } : current);
    }

    function endAudio() {
      if (opening.current !== run || run.audioEnded) return;
      run.audioEnded = true;
      run.audioReady = true;
      stopAudio(run);
      setSpin(current => current?.id === run.id ? { ...current, audioEnded: true } : current);
      landWhenReady();
    }

    audio.onloadedmetadata = () => { run.audioDuration = audio.duration; };
    audio.onended = endAudio;
    audio.onerror = endAudio;
    audio.onabort = endAudio;
    run.startTimer = setTimeout(endAudio, AUDIO_START_TIMEOUT);
    // Вызов play остаётся в обработчике клика, до ожидания сервера.
    void audio.play().then(() => {
      if (opening.current !== run || run.audioEnded) return;
      clearTimeout(run.startTimer);
      run.audioReady = true;
      softenDrop(run);
      landWhenReady();
    }, endAudio);

    try {
      const result = await onOpen(chosen.id);
      if (opening.current !== run) return;
      if (!result) {
        opening.current = null;
        stopAudio(run);
        setSpin(null);
        return;
      }
      run.skin = result.skin;
      landWhenReady();
      if (result.inventoryStale) {
        setError('Кейс открыт. Для обновления коллекции перезагрузите страницу.');
      }
    } catch (failure) {
      if (opening.current !== run) return;
      opening.current = null;
      stopAudio(run);
      setSpin(null);
      setError(failure.message?.replace(/\bBC\b/g, '₽') || 'Не удалось открыть кейс.');
    }
  }

  function finishVisual() {
    const run = opening.current;
    if (run?.id !== spin?.id || !run?.landing || run.visualEnded) return;
    run.visualEnded = true;
    setSpin(current => current?.id === run.id ? { ...current, visualEnded: true } : current);
  }

  return <motion.div {...rise}>
    <button className="ghost mb-4" onClick={onBack}>← К кейсам</button>
    <section className="glass mb-5 p-6 text-center">
      <CaseIllustration caseData={chosen} large />
      <h1 className="text-3xl font-black">{chosen.name}</h1>
    </section>
    <RouletteLane pool={chosen.skins} skin={spin?.skin} active={Boolean(spin)} resetKey={spin?.id}
      awaitingResult={Boolean(spin && !spin.skin)} duration={spin?.duration} sound={false} lateBrake
      onComplete={finishVisual} />
    <div className="my-4 text-center">
      <button className="cta" onClick={start} disabled={pending || running}>
        {pending ? 'Открываем кейс…' : running ? 'Прокрутка…' : `Открыть кейс (${fmt(chosen.price)} ₽)`}
      </button>
      {error && <p className="mt-3 text-sm text-rose-300" role="alert">{error}</p>}
    </div>
    {finished && <motion.div {...rise} className="glass p-5 text-center" aria-live="polite">
      <strong>{[spin.skin.gun, spin.skin.name].filter(Boolean).join(' | ')}</strong>
    </motion.div>}
    <h2 className="my-6 text-2xl font-black">Содержимое кейса</h2>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {chosen.skins.map(skin => <div key={skin.id}><SkinTile skin={skin} />
        <p className="caption mt-2 text-center">{((1 / skin.chance) / totalWeight).toLocaleString('ru-RU', { style: 'percent', maximumFractionDigits: 2 })}</p></div>)}
    </div>
  </motion.div>;
}
