import { motion } from 'framer-motion';

export default function CaseIllustration({ caseData, large = false }) {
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
