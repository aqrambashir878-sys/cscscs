import { useId, useRef, useState } from 'react';
import { CreditCard, Diamond, Wallet } from 'lucide-react';
import Modal from './Modal';

const tabs = [
  { id: 'cards', label: 'Карты' },
  { id: 'crypto', label: 'Крипта' },
  { id: 'skins', label: 'Скины' },
];

const currencies = ['RUB', 'BYN', 'UAH', 'USD', 'EUR'];
const cards = [
  { name: 'Visa', label: 'VISA', style: 'bg-blue-400/10 text-blue-200' },
  { name: 'Mastercard', label: 'Mastercard', style: 'bg-orange-400/10 text-orange-200' },
  { name: 'МИР', label: 'МИР', style: 'bg-emerald-400/10 text-emerald-200' },
];
const crypto = [
  { name: 'USDT (TRC20)', symbol: '₮', style: 'bg-emerald-400/15 text-emerald-200' },
  { name: 'BTC', symbol: '₿', style: 'bg-orange-400/15 text-orange-200' },
  { name: 'ETH', symbol: 'Ξ', style: 'bg-violet-400/15 text-violet-200' },
  { name: 'TON', symbol: '◈', style: 'bg-sky-400/15 text-sky-200' },
];

export default function DepositModal({ onClose, onSupport }) {
  const componentId = useId();
  const tabRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [currency, setCurrency] = useState(currencies[0]);
  const [coin, setCoin] = useState(crypto[0].name);
  const [maintenance, setMaintenance] = useState(false);
  const tab = tabs[active].id;
  const panelId = `${componentId}-panel`;

  function handleTabKey(event) {
    const next = {
      ArrowLeft: (active + tabs.length - 1) % tabs.length,
      ArrowRight: (active + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next].focus();
  }

  return (
    <Modal title="Пополнение баланса" onClose={onClose}>
      <Wallet className="text-emerald-200" aria-hidden="true" size={27} />
      <h2 className="mt-4 text-2xl font-black">Пополнение баланса</h2>
      <p className="caption mt-2">Демонстрационный режим. Платежи недоступны.</p>

      <div role="tablist" aria-label="Способы пополнения" className="mt-6 grid grid-cols-3 gap-2">
        {tabs.map(({ id, label }, index) => (
          <button key={id} type="button" role="tab" id={`${componentId}-${id}`}
            ref={element => { tabRefs.current[index] = element; }} aria-controls={panelId}
            aria-selected={active === index} tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={handleTabKey}
            className={`ghost px-2 text-sm ${active === index ? 'filter-active' : ''}`}>
            {label}
          </button>
        ))}
      </div>

      <form className="mt-5 space-y-4" onSubmit={event => {
        event.preventDefault();
        setMaintenance(true);
      }}>
        <div role="tabpanel" id={panelId} aria-labelledby={`${componentId}-${tab}`}
          tabIndex={tab === 'skins' ? 0 : undefined} className="space-y-4">
          {tab === 'cards' && <>
            <ul aria-label="Платёжные системы" className="flex flex-wrap gap-2">
              {cards.map(({ name, label, style }) => (
                <li key={name} className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold ${style}`}>
                  <CreditCard size={16} aria-hidden="true" />{label}
                </li>
              ))}
            </ul>
            <label className="block text-sm font-semibold">Валюта
              <select value={currency} onChange={event => setCurrency(event.target.value)} className="ghost mt-2 block w-full">
                {currencies.map(code => <option key={code} value={code}>{code}</option>)}
              </select>
            </label>
          </>}
          {tab === 'crypto' && (
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Криптовалюта</legend>
              <div className="grid grid-cols-2 gap-2">
                {crypto.map(({ name, symbol, style }) => (
                  <label key={name} className="flex cursor-pointer items-center gap-2 rounded-xl border border-sky-200/15 bg-slate-950/30 p-2 text-xs">
                    <input type="radio" name="deposit-coin" checked={coin === name} onChange={() => setCoin(name)} />
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full font-bold ${style}`} aria-hidden="true">{symbol}</span>
                    {name}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {tab === 'skins' ? (
            <p className="flex items-center gap-3 rounded-xl border border-cyan-100/10 bg-slate-950/30 p-4 text-sm">
              <Diamond className="shrink-0 text-cyan-200" size={18} aria-hidden="true" /> Вывод/Ввод скинов временно недоступен
            </p>
          ) : (
            <label className="block text-sm font-semibold">Сумма <span className="caption">· {tab === 'cards' ? currency : coin}</span>
              <input key={tab} type="number" min="0" step="any" inputMode="decimal" placeholder="0"
                className="ghost mt-2 block w-full" />
            </label>
          )}
        </div>

        <label className="block text-sm font-semibold">Промокод
          <input type="text" autoComplete="off" className="ghost mt-2 block w-full" />
        </label>
        <button type="submit" className="cta w-full">Пополнить</button>
        {maintenance && (
          <p role="status" className="rounded-xl border border-amber-300/25 bg-amber-300/10 p-3 text-sm text-amber-100">
            Платежная система на техническом обслуживании. Пополнение скоро заработает
          </p>
        )}
      </form>

      <p className="caption mt-5 border-t border-cyan-100/10 pt-4 text-xs leading-relaxed">
        Если после оплаты прошло более 30 минут, а баланс на сайте не пополнился, то напишите нам в{' '}
        <a href="#support" onClick={event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          onSupport();
        }} className="font-semibold text-cyan-200 underline underline-offset-2">техподдержку</a>.
      </p>
    </Modal>
  );
}
