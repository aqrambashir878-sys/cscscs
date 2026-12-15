import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const prices = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 })
const widths = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']
const entrance = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'tween', duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function ShowcaseGrid({ items = [] }) {
  const reduced = useReducedMotion()
  const staggerChildren = Math.min(0.06, 0.45 / Math.max(1, items.length - 1))

  return (
    <section aria-label="Коллекция" className="bg-[#0b1018] text-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
        <header className="mb-9 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
            Коллекция
          </h2>
          <span className="text-sm tabular-nums text-slate-300">Предметов — {items.length}</span>
        </header>

        {items.length === 0 ? (
          <p className="border-t border-white/15 py-10 text-slate-300">Коллекция пока пуста</p>
        ) : (
          <motion.ul
            initial={reduced ? false : 'hidden'}
            animate="visible"
            variants={{ visible: { transition: { staggerChildren } } }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5"
          >
            {items.map(({ id, title, subtitle, category, price, rarityColor }, index) => {
              const single = index === items.length - 1 && index % 2 === 0
              return (
                <motion.li
                  key={id}
                  variants={reduced ? undefined : entrance}
                  className={single ? 'sm:col-span-2 lg:col-span-12' : widths[index % 4]}
                >
                  <article
                    style={{ '--accent': rarityColor || '#93c5fd' }}
                    className="group relative isolate flex h-full min-h-56 flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/[0.045] p-6 backdrop-blur-xl [overflow-wrap:anywhere] sm:p-8 motion-safe:transition-transform motion-safe:duration-200 motion-safe:[@media(hover:hover)]:hover:-translate-y-1"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 opacity-20 motion-safe:transition-opacity motion-safe:duration-300 [@media(hover:hover)]:group-hover:opacity-35"
                      style={{ background: 'radial-gradient(ellipse at 95% 0%, var(--accent), transparent 68%)' }}
                    />
                    <p className="flex items-center gap-3 text-sm text-slate-300">
                      <span className="h-0.5 w-7 shrink-0 bg-[var(--accent)]" />
                      {category}
                    </p>
                    <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      {title}
                    </h3>
                    {subtitle && <p className="mt-2 text-sm leading-6 text-slate-300">{subtitle}</p>}
                    <dl className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-8">
                      <dt className="text-sm text-slate-400">Цена</dt>
                      <dd className="text-xl font-medium tabular-nums">
                        {typeof price === 'number' ? prices.format(price) : price ?? '—'}
                      </dd>
                    </dl>
                  </article>
                </motion.li>
              )
            })}
          </motion.ul>
        )}
      </div>
    </section>
  )
}
