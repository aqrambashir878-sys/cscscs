import { useMemo } from 'react';

export default function SnowBackdrop() {
  const flakes = useMemo(() => Array.from({length: 34}, (_,i) => ({left:`${(i*53.7)%100}%`, fontSize:10+(i*7)%12, duration:`${11+(i*3)%14}s`, delay:`-${i*.76}s`})), []);
  return <div aria-hidden className="fixed inset-0 z-0 pointer-events-none overflow-hidden">{flakes.map((f,i) => <span key={i} className="snowflake text-sky-100" style={{left:f.left,fontSize:f.fontSize,'--duration':f.duration,'--delay':f.delay}}>✳</span>)}</div>;
}
