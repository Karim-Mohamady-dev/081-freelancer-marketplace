import { useEffect, useState } from 'react'
import { ArrowUpRight, SealCheck } from '@phosphor-icons/react'
import { dicts, getList, getText, loadLang, saveLang, type Lang } from './i18n'
import { CookieBar, Faq, FinalCta, Header, LegalDialog, LeadForm, Pricing, SiteFooter, useLead } from './Shared'

type Proposal = { name: string; role: string; rate: string; days: string; match: string }
type Cat = { name: string; count: string; from: string; photo: string }
type Item = { title: string; text: string }
type Quote = { quote: string; name: string; role: string; avatar: string }

const KEY = '081-lang'
const COOKIE = '081-cookie'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadLang(KEY))
  const dict = dicts[lang]
  const t = (k: string) => getText(dict, k)
  const list = <T,>(k: string) => getList<T>(dict, k)
  const lead = useLead(t)
  const [legal, setLegal] = useState<'' | 'privacy' | 'terms'>('')
  const [cookieOpen, setCookieOpen] = useState(() => { try { return !localStorage.getItem(COOKIE) } catch { return true } })
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    saveLang(KEY, lang)
  }, [lang])
  function closeCookie(c: string) { try { localStorage.setItem(COOKIE, c) } catch { /* ignore */ } setCookieOpen(false) }

  const proposals = list<Proposal>('brief.list')
  const names = list<string>('strip.names')
  const cats = list<Cat>('cats.items')
  const problems = list<Item>('problem.items')
  const features = list<Item>('features.items')
  const steps = list<Item>('steps.items')
  const quotes = list<Quote>('social.items')
  const nav = [
    { href: '#talent', label: t('nav.product') },
    { href: '#features', label: t('nav.features') },
    { href: '#how', label: t('nav.how') },
    { href: '#pricing', label: t('nav.pricing') },
    { href: '#faq', label: t('nav.faq') },
  ]

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header t={t} list={list} lang={lang} setLang={setLang} brand="Daywork" nav={nav} />
      <main>
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-24">
            <div>
              <p className="mono uppercase tracking-[0.18em] text-accent">{t('hero.eyebrow')}</p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">{t('hero.title')}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t('hero.subtitle')}</p>
              <div className="mt-7"><LeadForm t={t} list={list} email={lead.email} setEmail={lead.setEmail} error={lead.error} sent={lead.sent} submit={lead.submit} id="email-hero" label={t('form.button')} /></div>
              <p className="mono mt-3 text-muted">{t('hero.proof')}</p>
              <p className="mt-8 flex items-center gap-2 text-sm text-muted"><SealCheck size={16} className="text-accent" />{t('hero.trust')}</p>
            </div>
            <div className="relative">
              <img src="/photos/hero-freelance.jpg" alt={t('hero.photoAlt')} className="h-56 w-full rounded-[var(--radius)] object-cover" loading="eager" />
              <div className="relative -mt-10 me-4 ms-4 rounded-[var(--radius)] border border-line bg-panel p-4 shadow-[0_18px_50px_-30px_rgba(28,22,19,0.45)]">
                <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
                  <div>
                    <p className="mono uppercase tracking-[0.18em] text-accent">{t('brief.label')}</p>
                    <p className="mt-1 text-base font-semibold leading-snug">{t('brief.title')}</p>
                    <p className="mono mt-1 text-muted">{t('brief.meta')}</p>
                  </div>
                  <div className="text-end">
                    <p className="text-lg font-semibold">{t('brief.budget')}</p>
                    <p className="mono text-muted">{t('brief.budgetLabel')}</p>
                  </div>
                </div>
                <p className="mono mt-3 uppercase tracking-[0.18em] text-muted">{t('brief.proposals')}</p>
                <ul className="mt-2 divide-y divide-line">
                  {proposals.map((p) => (
                    <li key={p.name} className="flex items-center justify-between gap-2 py-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{p.name}</p>
                        <p className="mono truncate text-muted">{p.role}</p>
                      </div>
                      <div className="text-end">
                        <p className="text-sm font-semibold">{p.rate}</p>
                        <p className="mono text-muted">{p.days} · {p.match}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-3 text-xs text-muted">{t('hero.caption')}</p>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-panel py-6">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-5">
            <p className="mono uppercase tracking-[0.18em] text-muted">{t('strip.label')}</p>
            {names.map((n) => <span key={n} className="text-sm font-medium text-ink/70">{n}</span>)}
          </div>
        </section>

        <section id="talent" className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mono uppercase tracking-[0.18em] text-accent">{t('cats.eyebrow')}</p>
              <h2 className="mt-3 max-w-lg text-3xl sm:text-4xl">{t('cats.title')}</h2>
            </div>
            <a href="#pricing" className="flex items-center gap-1 text-sm font-medium text-accent">{t('nav.cta')}<ArrowUpRight size={14} /></a>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cats.map((c) => (
              <article key={c.name} className="group overflow-hidden rounded-[var(--radius)] border border-line bg-panel">
                <img src={`/photos/${c.photo}`} alt={c.name} className="h-36 w-full object-cover" loading="lazy" />
                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <h3 className="text-sm font-semibold">{c.name}</h3>
                    <p className="mono text-muted">{c.count}</p>
                  </div>
                  <span className="mono whitespace-nowrap text-accent">{c.from}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-panel py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="mono uppercase tracking-[0.18em] text-accent">{t('problem.eyebrow')}</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">{t('problem.title')}</h2>
              <p className="mt-3 leading-relaxed text-muted">{t('problem.text')}</p>
            </div>
            <ol className="divide-y divide-line border-t border-line">
              {problems.map((p, i) => (
                <li key={p.title} className="grid gap-2 py-5 sm:grid-cols-[auto_1fr] sm:gap-5">
                  <span className="mono text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono uppercase tracking-[0.18em] text-accent">{t('features.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('features.title')}</h2>
          <div className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <article key={f.title}>
                <h3 className="border-b border-line pb-2 text-base">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono uppercase tracking-[0.18em] text-accent">{t('steps.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('steps.title')}</h2>
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <div key={s.title} className="border-t-2 border-accent pt-4">
                  <span className="mono text-muted">STEP 0{i + 1}</span>
                  <h3 className="mt-1 text-lg">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono uppercase tracking-[0.18em] text-accent">{t('social.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('social.title')}</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {quotes.map((q) => (
              <figure key={q.name} className="border-t border-line pt-4">
                <blockquote className="text-sm leading-relaxed">“{q.quote}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <img src={`/photos/${q.avatar}`} alt="" className="size-10 rounded-full object-cover" loading="lazy" />
                  <div>
                    <p className="text-sm font-semibold">{q.name}</p>
                    <p className="mono text-muted">{q.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <Pricing t={t} list={list} />
        <Faq t={t} list={list} />
        <FinalCta t={t} list={list} lead={lead} photo="cta-brief.jpg" />
      </main>
      <SiteFooter t={t} list={list} brand="Daywork" onLegal={setLegal} />
      <LegalDialog t={t} list={list} legal={legal} onClose={() => setLegal('')} />
      {cookieOpen && <CookieBar t={t} list={list} onClose={closeCookie} />}
    </div>
  )
}
