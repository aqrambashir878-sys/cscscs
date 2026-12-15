import React, { useState } from 'react'
import { ImageIcon } from 'lucide-react'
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

function Artwork({ image }) {
  const [failed, setFailed] = useState(false)

  if (!image || failed) {
    return (
      <div className="my-5 flex items-center justify-center gap-2 text-sm text-slate-300">
        <ImageIcon size={17} aria-hidden="true" />
        Арт в подготовке
      </div>
    )
  }

  return (
    <img
      src={image}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className="mx-auto my-3 h-36 w-full object-contain object-center sm:h-40"
    />
  )
}

export default function ShowcaseGrid({ items = [] }) {
  const reduced = useReducedMotion()
  const staggerChildren = Math.min(0.06, 0.45 / Math.max(1, items.length - 1))

  return (
    <section aria-label="Коллекция" className="col-span-full w-full min-w-0 bg-[#0b1018] text-slate-50">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
        <header className="mb-9 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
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
            className="grid w-full grid-cols-12 gap-4 lg:gap-5"
          >
            {items.map(({ id, title, subtitle, category, price, rarityColor, image }, index) => {
              const single = index === items.length - 1 && index % 2 === 0
              return (
                <motion.li
                  key={id}
                  variants={reduced ? undefined : entrance}
                  className={single ? 'col-span-12 min-w-0' : 'col-span-12 min-w-0 sm:col-span-6 ' + widths[index % 4]}
                >
                  <article
                    style={{
                      '--case-color': rarityColor || '#93c5fd',
                      borderColor: 'color-mix(in srgb, var(--case-color) 45%, transparent)',
                      boxShadow: '0 16px 32px -22px color-mix(in srgb, var(--case-color) 55%, transparent)',
                    }}
                    className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border bg-white/[0.045] p-5 backdrop-blur-xl [overflow-wrap:anywhere] sm:p-6 motion-safe:transition-transform motion-safe:duration-200 motion-safe:[@media(hover:hover)]:hover:-translate-y-1"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 opacity-40 motion-safe:transition-opacity motion-safe:duration-300 [@media(hover:hover)]:group-hover:opacity-55"
                      style={{ background: 'radial-gradient(ellipse at 50% 30%, var(--case-color), transparent 72%)' }}
                    />
                    <p className="flex max-w-full items-center gap-2 self-start rounded-full bg-slate-950/60 px-3 py-1 text-xs font-medium text-slate-200">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--case-color)]" />
                      {category}
                    </p>
                    <Artwork key={image} image={image} />
                    <h3 className="text-[1.7rem] font-bold leading-tight tracking-tight text-white sm:text-[2rem]">
                      {title}
                    </h3>
                    {subtitle && <p className="mt-2 text-sm leading-6 text-slate-300">{subtitle}</p>}
                    <dl className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-4">
                      <dt className="text-sm text-slate-400">Цена</dt>
                      <dd className="text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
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
