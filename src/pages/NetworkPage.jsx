import { useMemo, useState } from 'react'
import { chapters, regions, chapterName, flagOf } from '../data/chapters'
import { members } from '../data/members'
import { routes } from '../router'
import PageHeader from '../components/PageHeader'
import JoinModal from '../components/JoinModal'
import CtaBand from '../components/CtaBand'
import Icon from '../components/Icon'
import './NetworkPage.css'

const PAGE = 12
const hues = ['#0f4a30', '#a8500f', '#7a5212', '#1d6b49', '#8e3d08', '#3d5a2b']
const initials = (n) => n.split(' ').map((p) => p[0]).slice(0, 2).join('')
const regionOf = (id) => regions.find((r) => r.id === id)

export default function NetworkPage() {
  const [region, setRegion] = useState('all')
  const [cq, setCq] = useState('')
  const [join, setJoin] = useState(null) // null = closed, '' = open w/o preset, id = preset
  const [mChapter, setMChapter] = useState('all')
  const [mq, setMq] = useState('')
  const [shown, setShown] = useState(PAGE)

  const countries = new Set(chapters.map((c) => c.country)).size
  const visibleChapters = useMemo(() => chapters.filter((c) => (region === 'all' || c.region === region) && `${c.city} ${c.country}`.toLowerCase().includes(cq.toLowerCase())), [region, cq])
  const visibleMembers = useMemo(() => members.filter((m) => (mChapter === 'all' || m.chapter === mChapter) && `${m.name} ${m.profession}`.toLowerCase().includes(mq.toLowerCase())), [mChapter, mq])

  const viewMembers = (id) => { setMChapter(id); setMq(''); setShown(PAGE); document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' }) }

  return (
    <>
      <PageHeader eyebrow="Diaspora Network" title="Find Your Chapter. Join Your People." lead="Izhi sons and daughters organise in cities across the world. Find a chapter near you, meet its members and send a request to join." crumbs={[{ label: 'Diaspora Network' }]}>
        <ul className="nstats">
          <li><b>{chapters.length}</b><span>Chapters</span></li>
          <li><b>{regions.length}</b><span>Regions</span></li>
          <li><b>{countries}</b><span>Countries</span></li>
        </ul>
        <button className="btn btn--gold phead__btn" onClick={() => setJoin('')}>Join a Chapter <Icon name="arrow" /></button>
      </PageHeader>

      <section className="section section--cream" id="chapters-finder">
        <div className="container">
          <header className="section__head"><p className="eyebrow">Chapters</p><h2>Choose a Chapter</h2><p>Every chapter welcomes new members. Filter by region or search by city.</p></header>
          <div className="tools">
            <div className="chips" role="group" aria-label="Filter chapters by region">
              <button className={`chip ${region === 'all' ? 'is-on' : ''}`} aria-pressed={region === 'all'} onClick={() => setRegion('all')}>All <small>{chapters.length}</small></button>
              {regions.map((r) => (
                <button key={r.id} className={`chip ${region === r.id ? 'is-on' : ''}`} aria-pressed={region === r.id} onClick={() => setRegion(r.id)}>
                  <img src={r.image} alt="" width="20" height="20" />{r.label} <small>{chapters.filter((c) => c.region === r.id).length}</small>
                </button>
              ))}
            </div>
            <label className="search"><Icon name="search" size={16} /><input type="search" placeholder="Search city or country" value={cq} onChange={(e) => setCq(e.target.value)} aria-label="Search chapters" /></label>
          </div>

          {visibleChapters.length ? (
            <ul className="cgrid">
              {visibleChapters.map((c) => {
                const r = regionOf(c.region)
                const memberCount = members.filter((m) => m.chapter === c.id).length
                return (
                  <li className="card ccard" key={c.id}>
                    <div className="ccard__top"><img src={flagOf(c)} alt="" width="46" height="46" /><div><h3>{chapterName(c)}</h3><small>{c.country} · {r.label}</small></div></div>
                    <dl>
                      <div><dt><Icon name="members" size={15} />Members</dt><dd>{c.members}</dd></div>
                      <div><dt><Icon name="calendar" size={15} />Meets</dt><dd>{c.meets}</dd></div>
                      <div><dt><Icon name={c.mode === 'Online' ? 'video' : 'pin'} size={15} />Format</dt><dd>{c.mode}</dd></div>
                    </dl>
                    <div className="ccard__actions">
                      <button className="btn btn--gold" onClick={() => setJoin(c.id)}>Join Chapter</button>
                      {memberCount > 0 && <button className="btn btn--outline-dark" onClick={() => viewMembers(c.id)}>View Members</button>}
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="empty card">No chapter found. <a href={routes.contact}>Contact us</a> to start one in your city.</p>
          )}
          <p className="notice sample">Sample chapters and figures for layout — replace them in <code>src/data/chapters.js</code>.</p>
        </div>
      </section>

      <section className="section section--sand" id="directory">
        <div className="container">
          <header className="section__head"><p className="eyebrow">Members Directory</p><h2>Meet the Members</h2><p>Browse members who chose to be listed. Filter by chapter or search by name or profession.</p></header>
          <div className="tools">
            <label className="select"><span className="sr">Chapter</span>
              <select className="input" value={mChapter} onChange={(e) => { setMChapter(e.target.value); setShown(PAGE) }} aria-label="Filter members by chapter">
                <option value="all">All chapters</option>
                {chapters.map((c) => <option key={c.id} value={c.id}>{chapterName(c)}</option>)}
              </select></label>
            <label className="search"><Icon name="search" size={16} /><input type="search" placeholder="Search name or profession" value={mq} onChange={(e) => { setMq(e.target.value); setShown(PAGE) }} aria-label="Search members" /></label>
          </div>
          <p className="count" role="status">Showing {Math.min(shown, visibleMembers.length)} of {visibleMembers.length} members{mChapter !== 'all' && <> in <b>{chapterName(chapters.find((c) => c.id === mChapter))}</b> <button className="linkbtn" onClick={() => setMChapter('all')}>Clear</button></>}</p>

          {visibleMembers.length ? (
            <ul className="mgrid">
              {visibleMembers.slice(0, shown).map((m, i) => {
                const c = chapters.find((x) => x.id === m.chapter)
                return (
                  <li className="card mcard" key={m.id}>
                    <span className="mcard__avatar" style={{ background: hues[(m.name.length + i) % hues.length] }} aria-hidden="true">{initials(m.name)}</span>
                    <h3>{m.name}</h3>
                    <p>{m.profession}</p>
                    <small><Icon name="pin" size={13} />{c.city}, {c.country}</small>
                    <span className={`tag ${m.role !== 'Member' ? 'tag--gold' : ''}`}>{m.role} · since {m.joined}</span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="empty card">No members match your search.</p>
          )}
          {shown < visibleMembers.length && (
            <div className="more"><button className="btn btn--dark" onClick={() => setShown(shown + PAGE)}>Load more members</button></div>
          )}
          <p className="notice sample">Sample, fictional directory for layout. Only list members who have consented.</p>
        </div>
      </section>

      <CtaBand title="Don’t see a chapter in your city?" text="Tell us where you are and how many people are interested, and we’ll help you start one." actions={[{ label: 'Start a Chapter', href: routes.contact }, { label: 'Join Any Chapter', href: '#chapters-finder', variant: 'dark' }]} />
      {join !== null && <JoinModal chapterId={join} onClose={() => setJoin(null)} />}
    </>
  )
}
