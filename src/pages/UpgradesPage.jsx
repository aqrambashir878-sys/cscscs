import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { rise } from '../utils/format';

export default function UpgradesPage({ level, setLevel }) {
  return <motion.div {...rise} className="glass p-10 text-center">
    <Shield size={60} className="mx-auto text-cyan-200" aria-hidden="true" />
    <h1 className="mt-4 text-3xl font-black">ICE LAB</h1>
    <p className="caption mx-auto mt-2 max-w-lg">
      Учебный экран: кнопка меняет только демо-уровень и не изменяет предметы в коллекции.
    </p>
    <h2 className="mt-8 text-2xl font-black text-cyan-200">Демо-уровень {level}</h2>
    <button className="cta mt-5" onClick={() => setLevel(value => value + 1)}>Повысить демо-уровень</button>
  </motion.div>;
}
