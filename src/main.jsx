import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('B-SITE render error:', error, info); }
  render() {
    if (this.state.error) return <div style={{minHeight:'100vh',background:'#07111e',color:'#f0f9ff',padding:'32px',fontFamily:'sans-serif'}}>
      <h1 style={{color:'#7dd3fc'}}>B-SITE — ошибка загрузки</h1>
      <p>Открой консоль разработчика (F12 → Console) и скопируй красную ошибку.</p>
      <pre style={{whiteSpace:'pre-wrap',color:'#fca5a5',background:'#172537',padding:16,borderRadius:12}}>{String(this.state.error)}</pre>
      <button onClick={()=>location.reload()} style={{padding:12,border:0,borderRadius:8}}>Перезагрузить страницу</button>
    </div>;
    return this.props.children;
  }
}

const el = document.getElementById('root');
if (!el) throw new Error('В index.html отсутствует <div id="root"></div>');
createRoot(el).render(<ErrorBoundary><App /></ErrorBoundary>);
