import React, { useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import CaseIllustration from '../src/components/CaseIllustration.jsx';
import CaseCard from '../src/components/CaseCard.jsx';
import { CASE_MOTIFS } from '../src/components/caseMotifs.jsx';
import { CASES } from '../src/data.js';
import '../src/styles.css';

CASE_MOTIFS['broken-review'] = { Motif() { throw new Error('Intentional artwork boundary check'); } };
const themes = new Set(CASES.map(c => CASE_MOTIFS[c.id]?.Motif));
if (themes.size !== 29 || CASES.some(c => !CASE_MOTIFS[c.id])) throw new Error('Incomplete or duplicated motifs');
function Review() {
  const [mobile, setMobile] = useState(false);
  const [report, setReport] = useState('Measuring');
  useLayoutEffect(() => {
    const timer = setTimeout(() => {
      const frames = [...document.querySelectorAll('[data-review] [aria-hidden="true"][style*="aspect-ratio"]')];
      const sizes = frames.map(el => el.getBoundingClientRect());
      const ids = [...document.querySelectorAll('svg [id]')].map(el => el.id);
      const ratios = sizes.every(s => Math.abs(s.width / s.height - 400 / 260) < .01);
      const gradients = ids.length === new Set(ids).size;
      const references = [...document.querySelectorAll('svg [fill], svg [stroke]')].every(el => ['fill','stroke'].every(a => {
        const ref = /^url\(#(.+)\)$/.exec(el.getAttribute(a) ?? '');
        return !ref || document.getElementById(ref[1]);
      }));
      const images = document.querySelectorAll('[data-review] img, [data-review] image').length;
      const fallback = document.querySelector('[data-fallback]').textContent.includes('Арт в подготовке');
      setReport(JSON.stringify({ motifs: themes.size, frames: frames.length, ratios, uniqueGradientIds: gradients, validReferences: references, rasterImages: images, errorFallback: fallback, overflow: document.documentElement.scrollWidth > innerWidth, width: Math.round(sizes[0].width), height: Math.round(sizes[0].height) }));
    }, 250);
    return () => clearTimeout(timer);
  }, [mobile]);
  return <main style={{maxWidth:mobile?320:1100, margin:'0 auto', padding:mobile?12:24}}>
    <header style={{position:'sticky', top:0, background:'#07111ef5', padding:'12px 0', zIndex:100}}>
      <h1 style={{fontSize:22,fontWeight:800}}>29 procedural case illustrations</h1>
      <button className="ghost" onClick={() => setMobile(v => !v)}>{mobile ? 'Desktop layout' : 'Mobile layout'}</button>
      <p role="status" style={{fontSize:11,overflowWrap:'anywhere',marginTop:8}}>{report}</p>
    </header>
    <div data-review style={{display:'grid', gridTemplateColumns:mobile?'1fr':'repeat(3,minmax(0,1fr))', gap:16, marginTop:20}}>
      {CASES.map(c => <CaseCard key={c.id} caseData={c} onOpen={() => {}} onFavorite={() => {}} />)}
      <section><CaseIllustration caseData={{id:'unknown-review',color:'#abc'}} /><p>Unknown case</p></section>
      <section><CaseIllustration /><p>Missing data</p></section>
      <section data-fallback><CaseIllustration caseData={{id:'broken-review'}} /><p>Error boundary</p></section>
    </div>
  </main>;
}
createRoot(document.getElementById('root')).render(<Review />);
