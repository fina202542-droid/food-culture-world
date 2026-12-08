import { useState } from 'react'
import { Link } from 'react-router-dom'
import { profiles } from '../data/profiles'
import PageHero from '../components/PageHero'
import WikiImage from '../components/WikiImage'
export default function Food(){
  const [c,setC]=useState('ALL')
  const list=profiles.filter(p=>c==='ALL'||p.code===c)
  return <main>
    <PageHero kicker="A TASTE OF EVERYWHERE" title="Food Around the World" text="Real dishes, what they are, and where to try them. Pick a country to focus.">
      <div className="letter-row"><button className={c==='ALL'?'on':''} onClick={()=>setC('ALL')}>All</button>{profiles.map(p=><button key={p.code} className={c===p.code?'on':''} onClick={()=>setC(p.code)}>{p.flag} {p.name}</button>)}</div></PageHero>
    <section className="page-width section-tight">{list.map(p=><div className="country-section" key={p.code}>
      <div className="country-section-title"><span className="big-flag">{p.flag}</span><div><span>{p.continent.toUpperCase()}</span><h2>{p.name}</h2></div><Link className="card-link" to={`/country/${p.code}`}>Full guide →</Link></div>
      <div className="dish-grid">{p.dishes.map(d=><article className="dish-card" key={d.n}><WikiImage title={d.w} alt={`${d.n}, ${p.name}`} size={640}/><div><h3>{d.n}</h3><p>{d.d}</p></div></article>)}</div></div>)}
    </section>
  </main>
}
