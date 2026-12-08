import { useState } from 'react'
import { X } from 'lucide-react'
import { profiles } from '../data/profiles'
import PageHero from '../components/PageHero'
import WikiImage from '../components/WikiImage'
const items=profiles.flatMap(p=>[
  ...p.dishes.map(d=>({w:d.w,title:d.n,desc:d.d,country:p,tag:'Food'})),
  ...p.places.map(d=>({w:d.w,title:d.n,desc:d.d,country:p,tag:'Places'}))])
export default function Gallery(){
  const [tag,setTag]=useState('All'); const [c,setC]=useState('ALL'); const [open,setOpen]=useState(null)
  const shown=items.filter(i=>(tag==='All'||i.tag===tag)&&(c==='ALL'||i.country.code===c))
  return <main>
    <PageHero kicker="VISUAL JOURNEYS" title="Photo Gallery" text="Real photographs of dishes and places from Wikimedia Commons. Click any photo for details.">
      <div className="letter-row">{['All','Food','Places'].map(t=><button key={t} className={tag===t?'on':''} onClick={()=>setTag(t)}>{t}</button>)}</div>
      <div className="letter-row"><button className={c==='ALL'?'on':''} onClick={()=>setC('ALL')}>All countries</button>{profiles.map(p=><button key={p.code} className={c===p.code?'on':''} onClick={()=>setC(p.code)}>{p.flag} {p.name}</button>)}</div></PageHero>
    <section className="page-width section-tight"><div className="gallery-grid">{shown.map(i=><button key={i.w} className="gallery-item" onClick={()=>setOpen(i)}><WikiImage title={i.w} alt={i.title} size={640} credit={false}/><span>{i.country.flag} {i.title}</span></button>)}</div>
      <p className="directory-note">Photos come from Wikipedia and Wikimedia Commons. Each has its own licence, so open the credit link in the full view before reusing one.</p></section>
    {open&&<div className="lightbox" onClick={()=>setOpen(null)} role="dialog" aria-modal="true"><button aria-label="Close"><X/></button><div className="lb-inner" onClick={e=>e.stopPropagation()}><WikiImage title={open.w} alt={open.title} size={1280}/><h3>{open.country.flag} {open.title} · {open.country.name}</h3><p>{open.desc}</p></div></div>}
  </main>
}
