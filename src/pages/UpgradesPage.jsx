import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { rise } from '../utils/format';

export default function UpgradesPage({ level,setLevel }) {return <motion.div {...rise} className="glass p-10 text-center"><Shield size={60} className="text-cyan-200 mx-auto"/><h1 className="text-3xl font-black mt-4">ICE LAB</h1><p className="caption mt-2">Гарантированное тренировочное улучшение коллекции.</p><h2 className="text-2xl text-cyan-200 font-black mt-8">Уровень {level}</h2><button className="cta mt-5" onClick={()=>setLevel(n=>n+1)}>Повысить уровень бесплатно</button></motion.div>}
