import { LifeBuoy, ShieldCheck, Star, UserRound } from 'lucide-react';

const features = [
  [ShieldCheck, 'Прозрачные шансы', 'Вероятности видны в содержимом каждого кейса.'],
  [UserRound, 'Аккаунт B-SITE', 'Баланс и коллекция загружаются с сервера.'],
  [Star, 'Режимы игры', 'Дуэли с игроками и ежедневные опросы.'],
];

export default function Footer({ onSupport, compact = false }) {
  return <footer className={`relative border-t border-white/10 bg-slate-950/40 ${compact ? 'footer--compact' : ''}`}>
    <div className="footer-shell max-w-7xl mx-auto px-4 pt-8 pb-6">
      {!compact && <div className="grid sm:grid-cols-3 gap-5">
        {features.map(([Icon, title, description]) => <div key={title} className="flex gap-3">
          <Icon className="shrink-0 text-cyan-200" size={20} />
          <div><h2 className="font-bold text-sm">{title}</h2><p className="caption mt-1">{description}</p></div>
        </div>)}
      </div>}
      <button type="button" className={`ghost ${compact ? '' : 'mt-6'} inline-flex items-center gap-2 text-sm`} onClick={onSupport}>
        <LifeBuoy size={16} aria-hidden="true" /> Форма поддержки
      </button>
      <p className={`caption ${compact ? '' : 'mt-6 pt-5 border-t border-white/10'}`}>B-SITE · Frost Season · Демонстрация без реальных платежей и ставок</p>
    </div>
  </footer>;
}
