import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Compass, Globe2, Landmark, Languages, Map, Utensils } from 'lucide-react'
import { faqs, services } from '../data/site'
import PageHero from '../components/PageHero'
const icons={Globe2,Map,Utensils,Landmark,Compass,Languages}
export default function Help(){
  const [open,setOpen]=useState(0); const [q,setQ]=useState('')
  const list=faqs.filter(f=>(f.q+f.a).toLowerCase().includes(q.toLowerCase()))
  return <main>
    <PageHero kicker="HELP & SERVICES" title="How can we help?" text="Answers to common questions and an overview of everything the site offers."/>
    <section className="page-width section-tight"><div className="section-heading"><div><span className="section-kicker">OUR SERVICES</span><h2>What you can do here</h2></div></div>
      <div className="values-grid three">{services.map(s=>{const I=icons[s.icon];return <Link to={s.to} className="detail-card service" key={s.title}><I className="val-icon"/><h3>{s.title}</h3><p>{s.text}</p></Link>})}</div></section>
    <section className="page-width section-tight narrow"><div className="section-heading"><div><span className="section-kicker">FAQ</span><h2>Frequently asked questions</h2></div></div>
      <input className="faq-search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search help..."/>
      {list.map((f,i)=><div className={`faq ${open===i?'open':''}`} key={f.q}><button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}>{f.q}<ChevronDown size={18}/></button>{open===i&&<p>{f.a}</p>}</div>)}
      {!list.length&&<p className="empty-state">No matching questions.</p>}
      <div className="help-cta"><h3>Still need help?</h3><p>Send us a message and we will get back to you.</p><Link to="/contact" className="light-button">Contact support</Link></div></section>
  </main>
}
