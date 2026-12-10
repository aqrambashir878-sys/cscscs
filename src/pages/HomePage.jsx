import { motion } from 'framer-motion';
import { ArrowRight, Snowflake } from 'lucide-react';
import CaseCard from '../components/CaseCard';
import { CASES } from '../data';
import { rise } from '../utils/format';

export default function HomePage({ onNavigate, cardProps }) {
  return <motion.div {...rise} className="space-y-8">
    <section className="frost-hero glass">
      <Snowflake className="frost-hero-art" aria-hidden strokeWidth={.75} />
      <div className="relative max-w-xl">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight">Зима на <span className="text-cyan-200">B-SITE</span></h1>
        <p className="mt-4 text-slate-200">Зимние коллекции CS2, ежедневные вопросы и тренировочные дуэли.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button className="cta" onClick={() => onNavigate('cases')}>Каталог кейсов</button>
          <button className="ghost" onClick={() => onNavigate('quizzes')}>Пройти опрос</button>
        </div>
      </div>
    </section>
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-black">Зимняя витрина</h2>
        <button className="flex items-center gap-2 text-sm text-cyan-200" onClick={() => onNavigate('cases')}>
          Все кейсы <ArrowRight size={16} />
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CASES.slice(0, 3).map(item => <CaseCard key={item.id} {...cardProps(item)} />)}
      </div>
    </section>
  </motion.div>;
}
