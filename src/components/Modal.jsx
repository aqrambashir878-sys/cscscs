import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

export default function Modal({ title = 'Диалог', children, onClose }) {
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current.focus();

    function handleKey(event) {
      if (event.key === 'Escape') close.current();
      if (event.key !== 'Tab') return;
      const focusable = panel.current.querySelectorAll('button:not(:disabled):not([tabindex="-1"]), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first) return;
      const active = document.activeElement;
      if (active === panel.current || (!event.shiftKey && active === last) || (event.shiftKey && active === first)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }

    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  return createPortal(<motion.div className="app-modal fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md grid place-items-center p-4"
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}
      className="max-h-[90vh] overflow-y-auto w-full max-w-lg rounded-3xl bg-[#132539] border border-cyan-200/20 shadow-ice p-6"
      initial={{ scale: .96, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }}
      exit={{ scale: .96, y: 12, opacity: 0 }} transition={{ duration: .22 }}>
      <button className="icon-button float-right" onClick={onClose} aria-label="Закрыть"><X size={21} /></button>
      {children}
    </motion.div>
  </motion.div>, document.body);
}
