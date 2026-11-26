import { useEffect, useMemo, useState } from 'react'
import { Briefcase, Globe, MagnifyingGlass, Plus, Star, User } from '@phosphor-icons/react'
import { t, type Lang } from './i18n'
import { freelancers, jobs as seedJobs, type Category, type Freelancer, type Job, type Proposal } from './data'

const KEY = 'workbridge-lang'
const STORE_JOBS = 'workbridge-jobs-v1'
const STORE_PROP = 'workbridge-proposals-v1'
const CATS: Category[] = ['development', 'design', 'writing', 'marketing']

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'))
  const [tab, setTab] = useState<'jobs' | 'freelancers' | 'proposals'>('jobs')
  const [jobs, setJobs] = useState<Job[]>(() => { try { const r = localStorage.getItem(STORE_JOBS); return r ? JSON.parse(r) as Job[] : seedJobs } catch { return seedJobs } })
  const [proposals, setProposals] = useState<Proposal[]>(() => { try { const r = localStorage.getItem(STORE_PROP); return r ? JSON.parse(r) as Proposal[] : [] } catch { return [] } })
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<'all' | Category>('all')
  const [fq, setFq] = useState('')
  const [fcat, setFcat] = useState<'all' | Category>('all')
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [selectedFr, setSelectedFr] = useState<Freelancer | null>(null)
  const [showPost, setShowPost] = useState(false)
  const [price, setPrice] = useState('')
  const [cover, setCover] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState('')
  const [post, setPost] = useState({ title: '', category: 'development' as Category, budget: '', duration: '', skills: '', description: '' })
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem(KEY, lang) }, [lang])
  useEffect(() => { localStorage.setItem(STORE_JOBS, JSON.stringify(jobs)) }, [jobs])
  useEffect(() => { localStorage.setItem(STORE_PROP, JSON.stringify(proposals)) }, [proposals])
  const tr = (k: string) => t(lang, k)
  const filteredJobs = useMemo(() => jobs.filter(j => (cat === 'all' || j.category === cat) && (q.trim() === '' || (j.title + j.skills.join(' ')).toLowerCase().includes(q.toLowerCase()))), [jobs, cat, q])
  const filteredFr = useMemo(() => freelancers.filter(f => (fcat === 'all' || f.category === fcat) && (fq.trim() === '' || (f.name + f.role + f.skills.join(' ')).toLowerCase().includes(fq.toLowerCase()))), [fq, fcat])
  const avgRating = (freelancers.reduce((s, f) => s + f.rating, 0) / freelancers.length).toFixed(1)
  const sendProposal = () => {
    const e: Record<string, string> = {}
    if (!selectedJob) return
    if (!price || Number(price) <= 0) e.price = tr('priceReq')
    if (cover.trim().length < 20) e.cover = tr('coverReq')
    setErrors(e); if (Object.keys(e).length) return
    setProposals([{ id: `p${Date.now()}`, jobId: selectedJob.id, jobTitle: selectedJob.title, price: Number(price), cover: cover.trim(), date: new Date().toISOString().slice(0, 10) }, ...proposals])
    setPrice(''); setCover(''); setNotice(tr('proposalSent'))
  }
  const submitJob = () => {
    const e: Record<string, string> = {}
    if (!post.title.trim()) e.title = tr('titleReq')
    if (!post.budget || Number(post.budget) <= 0) e.price = tr('priceReq')
    setErrors(e); if (Object.keys(e).length) return
    const nj: Job = { id: `j${Date.now()}`, title: post.title.trim(), category: post.category, budget: Number(post.budget), duration: post.duration.trim() || '2 weeks', skills: post.skills.split(',').map(s => s.trim()).filter(Boolean), description: post.description.trim() || post.title.trim(), client: 'You', posted: new Date().toISOString().slice(0, 10) }
    setJobs([nj, ...jobs]); setShowPost(false); setPost({ title: '', category: 'development', budget: '', duration: '', skills: '', description: '' }); setNotice(tr('created'))
  }
  const chip = (s: string) => <span key={s} className="caption-4 rounded-full bg-[#FFFBEB] px-2 py-1 text-[#92400E]">{s}</span>
  return (
    <div className="min-h-screen bg-white text-[#181818]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-2 focus:bg-white">Skip</a>
      <header className="sticky top-4 z-20 mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between gap-4 rounded-2xl border border-[#e3e3e3] bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
          <span className="title-1 flex items-center gap-2 font-semibold"><Briefcase size={22} className="text-[#B45309]" />{tr('appName')}</span>
          <div className="hidden items-center gap-2 md:flex">
            {([['jobs', tr('jobs')], ['freelancers', tr('viewProfile')], ['proposals', tr('myProposals')]] as const).map(([id, label]) => <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined} className={`button-sm motion-hover rounded-full px-4 py-2 active:scale-[0.98] ${tab === id ? 'bg-[#181818] text-white' : 'text-[#555] hover:bg-[#f5f5f5]'}`}>{label}</button>)}
          </div>
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="button-sm motion-hover flex items-center gap-2 rounded-full border border-[#e3e3e3] px-3 py-2 active:scale-[0.98]"><Globe size={16} />{tr('langSwitch')}</button>
        </nav>
        <div className="mt-4 flex gap-2 overflow-x-auto md:hidden">
          {([['jobs', tr('jobs')], ['freelancers', tr('viewProfile')], ['proposals', tr('myProposals')]] as const).map(([id, label]) => <button key={id} onClick={() => setTab(id)} className={`button-sm shrink-0 rounded-full px-4 py-2 ${tab === id ? 'bg-[#181818] text-white' : 'border border-[#e3e3e3]'}`}>{label}</button>)}
        </div>
      </header>
      <main id="main" className="mx-auto max-w-6xl px-4 pb-16">
        <section className="pt-12 pb-8">
          <h1 className="heading-1 hero-gradient max-w-[680px]">{tr('heroTitle')}</h1>
          <p className="body-3 mt-4 max-w-[680px] text-[#555]">{tr('heroSub')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => { setTab('jobs'); setShowPost(v => !v) }} className="button-md motion-hover flex items-center gap-2 rounded-xl bg-[#B45309] px-3 py-2 text-white active:scale-[0.98]"><Plus size={18} />{tr('newJob')}</button>
            <span className="caption-2 self-center rounded-full bg-[#FFFBEB] px-3 py-2 text-[#92400E]">{tr('avgRating')}: {avgRating} / 5 · {freelancers.length} {tr('viewProfile')}</span>
          </div>
          {notice && <p role="status" className="caption-2 mt-3 text-[#0F766E]">{notice}</p>}
        </section>
        {tab === 'jobs' && (
          <section>
            <div className="flex flex-wrap gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#e3e3e3] px-3 py-2 min-w-52"><MagnifyingGlass size={16} /><input value={q} onChange={e => setQ(e.target.value)} placeholder={tr('searchJobsPh')} aria-label={tr('searchJobsPh')} className="w-full bg-transparent text-sm outline-none" /></div>
              <select value={cat} onChange={e => setCat(e.target.value as 'all' | Category)} aria-label={tr('category')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2"><option value="all">{tr('category')}: {tr('jobs')}</option>{CATS.map(c => <option key={c} value={c}>{tr(c)}</option>)}</select>
            </div>
            {showPost && (
              <div className="mt-4 rounded-2xl border border-[#e3e3e3] p-4 sm:p-6">
                <h2 className="heading-6">{tr('postJob')}</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="block"><span className="title-4">{tr('title')}</span><input value={post.title} onChange={e => setPost({ ...post, title: e.target.value })} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" />{errors.title && <span className="caption-2 text-[#B91C1C]">{errors.title}</span>}</label>
                  <label className="block"><span className="title-4">{tr('category')}</span><select value={post.category} onChange={e => setPost({ ...post, category: e.target.value as Category })} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm">{CATS.map(c => <option key={c} value={c}>{tr(c)}</option>)}</select></label>
                  <label className="block"><span className="title-4">{tr('budget')} (USD)</span><input type="number" min="1" value={post.budget} onChange={e => setPost({ ...post, budget: e.target.value })} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" dir="ltr" />{errors.price && <span className="caption-2 text-[#B91C1C]">{errors.price}</span>}</label>
                  <label className="block"><span className="title-4">{tr('duration')}</span><input value={post.duration} onChange={e => setPost({ ...post, duration: e.target.value })} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" /></label>
                  <label className="block sm:col-span-2"><span className="title-4">{tr('skills')}</span><input value={post.skills} onChange={e => setPost({ ...post, skills: e.target.value })} placeholder="React, TypeScript" className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" dir="ltr" /></label>
                </div>
                <div className="mt-4 flex gap-2"><button onClick={submitJob} className="button-md rounded-xl bg-[#B45309] px-3 py-2 text-white active:scale-[0.98]">{tr('postJob')}</button><button onClick={() => setShowPost(false)} className="button-md rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('cancel')}</button></div>
              </div>
            )}
            {filteredJobs.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('noJobs')}</p><button onClick={() => { setQ(''); setCat('all') }} className="button-sm mt-4 rounded-xl bg-[#181818] px-3 py-2 text-white">{tr('clearFilters')}</button></div> : (
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {filteredJobs.map(j => (
                  <li key={j.id}><article className="flex h-full flex-col rounded-2xl border border-[#e3e3e3] p-4">
                    <div className="flex justify-between gap-2"><span className="caption-4 rounded-full bg-[#FFFBEB] px-3 py-1 text-[#92400E]">{tr(j.category)}</span><span className="caption-5 text-[#777]">{tr('posted')}: {j.posted}</span></div>
                    <h3 className="title-2 mt-3 font-semibold">{j.title}</h3>
                    <p className="body-6 mt-2 line-clamp-2 text-[#555]">{j.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">{j.skills.map(chip)}</div>
                    <p className="body-5 mt-4">{tr('budget')}: ${j.budget.toLocaleString()} · {tr('duration')}: {j.duration} · {j.client}</p>
                    <button onClick={() => { setSelectedJob(j); setSelectedFr(null) }} className="button-sm motion-hover mt-4 rounded-xl bg-[#181818] px-3 py-2 text-white active:scale-[0.98]">{tr('jobDetails')}</button>
                  </article></li>
                ))}
              </ul>
            )}
            {selectedJob && (
              <article className="mt-4 rounded-2xl border border-[#B45309] p-4 sm:p-6">
                <h2 className="heading-6">{selectedJob.title}</h2>
                <p className="body-3 mt-3">{selectedJob.description}</p>
                <p className="body-5 mt-3">{tr('budget')}: ${selectedJob.budget.toLocaleString()} · {tr('duration')}: {selectedJob.duration}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="block"><span className="title-4">{tr('apply')} — {tr('budget')} (USD)</span><input type="number" min="1" value={price} onChange={e => setPrice(e.target.value)} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" dir="ltr" />{errors.price && <span className="caption-2 text-[#B91C1C]">{errors.price}</span>}</label>
                  <label className="block"><span className="title-4">{tr('coverReq')}</span><textarea value={cover} onChange={e => setCover(e.target.value)} rows={2} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" />{errors.cover && <span className="caption-2 text-[#B91C1C]">{errors.cover}</span>}</label>
                </div>
                <div className="mt-4 flex gap-2"><button onClick={sendProposal} className="button-md rounded-xl bg-[#B45309] px-3 py-2 text-white active:scale-[0.98]">{tr('apply')}</button><button onClick={() => setSelectedJob(null)} className="button-md rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('cancel')}</button></div>
              </article>
            )}
          </section>
        )}
        {tab === 'freelancers' && (
          <section>
            <div className="flex flex-wrap gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#e3e3e3] px-3 py-2 min-w-52"><MagnifyingGlass size={16} /><input value={fq} onChange={e => setFq(e.target.value)} placeholder={tr('searchPh')} aria-label={tr('searchPh')} className="w-full bg-transparent text-sm outline-none" /></div>
              <select value={fcat} onChange={e => setFcat(e.target.value as 'all' | Category)} aria-label={tr('category')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2"><option value="all">{tr('category')}</option>{CATS.map(c => <option key={c} value={c}>{tr(c)}</option>)}</select>
            </div>
            {filteredFr.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('noFreelancers')}</p></div> : (
              <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredFr.map(f => (
                  <li key={f.id}><article className="rounded-2xl border border-[#e3e3e3] p-4">
                    <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFFBEB] text-[#B45309]"><User size={22} /></span><div><h3 className="title-3 font-semibold">{f.name}</h3><p className="caption-2 text-[#555]">{f.role}</p></div></div>
                    <p className="body-6 mt-3 text-[#555]">{f.bio}</p>
                    <p className="body-5 mt-3 flex items-center gap-1"><Star size={16} weight="fill" className="text-[#B45309]" />{f.rating} · {f.jobsDone} {tr('proposals')} · ${f.rate}/{tr('rate')}</p>
                    <div className="mt-3 flex flex-wrap gap-2">{f.skills.map(chip)}</div>
                    <button onClick={() => setSelectedFr(f)} className="button-sm motion-hover mt-4 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 active:scale-[0.98]">{tr('viewProfile')}</button>
                  </article></li>
                ))}
              </ul>
            )}
            {selectedFr && (
              <article className="mt-4 rounded-2xl border border-[#B45309] p-4 sm:p-6">
                <h2 className="heading-6">{selectedFr.name} — {selectedFr.role}</h2>
                <p className="body-3 mt-2">{selectedFr.bio}</p>
                <h3 className="title-2 mt-4 font-semibold">{tr('viewProfile')}</h3>
                <ul className="mt-2 list-disc space-y-1 ps-5">{selectedFr.portfolio.map(p => <li key={p} className="body-6">{p}</li>)}</ul>
                <p className="body-5 mt-3">{tr('experience')}: {selectedFr.jobsDone} {tr('proposals')} · ${selectedFr.rate}/{tr('rate')}</p>
                <div className="mt-4 flex gap-2"><button onClick={() => { setNotice(tr('hired')); setSelectedFr(null) }} className="button-md rounded-xl bg-[#B45309] px-3 py-2 text-white active:scale-[0.98]">{tr('hire')}</button><button onClick={() => setSelectedFr(null)} className="button-md rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('cancel')}</button></div>
              </article>
            )}
          </section>
        )}
        {tab === 'proposals' && (
          <section>
            <h2 className="heading-5">{tr('myProposals')} ({proposals.length})</h2>
            {proposals.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('noProposals')}</p></div> : (
              <ul className="mt-4 space-y-4">{proposals.map(p => <li key={p.id} className="rounded-2xl border border-[#e3e3e3] p-4"><p className="title-3 font-semibold">{p.jobTitle}</p><p className="body-6 mt-2 text-[#555]">${p.price} · {p.date}</p><p className="body-3 mt-2">{p.cover}</p></li>)}</ul>
            )}
          </section>
        )}
        <section className="mt-16 rounded-2xl bg-[#181818] p-8 text-white"><p className="heading-3 max-w-[680px]">{tr('tagline')}</p></section>
      </main>
      <footer className="border-t border-[#e3e3e3] py-8"><div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4"><p className="caption-2 text-[#777]">{tr('footerNote')}</p><div className="flex gap-4"><a href="#" className="caption-2">{tr('privacy')}</a><a href="#" className="caption-2">{tr('terms')}</a></div></div></footer>
    </div>
  )
}
