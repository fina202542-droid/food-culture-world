import { Link } from 'react-router-dom'
import { ArrowLeft, Check, ExternalLink, MapPin, CalendarDays } from 'lucide-react'
import WikiImage from '../components/WikiImage'
const maps=q=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export default function CountryGuide({p}){
  return <main className="country-page">
    <section className="guide-hero"><div className="page-width guide-hero-in"><div><Link to="/countries" className="back-link"><ArrowLeft size={16}/>Back to countries</Link><span className="country-continent">{p.flag} {p.continent.toUpperCase()}</span><h1>{p.name}</h1><p className="prose">{p.intro}</p>
      <a className="light-button" href={maps(p.name)} target="_blank" rel="noreferrer">Open in Google Maps <ExternalLink size={15}/></a></div><WikiImage title={p.hero} alt={p.name} size={960}/></div></section>
    <div className="page-width country-content">
      <section className="country-section"><div className="country-section-title"><div><span>LOCAL FLAVOURS</span><h2>What to eat</h2></div></div><div className="dish-grid">{p.dishes.map(d=><article className="dish-card" key={d.n}><WikiImage title={d.w} alt={d.n} size={640}/><div><h3>{d.n}</h3><p>{d.d}</p></div></article>)}</div></section>
      <section className="country-section"><div className="country-section-title"><div><span>PEOPLE & HERITAGE</span><h2>Culture & traditions</h2></div></div><div className="culture-list wide">{p.culture.map(c=><div key={c.t}><h4>{c.t}</h4><p>{c.d}</p></div>)}</div>
        <h4 className="mini-title">Etiquette tips</h4><ul className="tips">{p.etiquette.map(e=><li key={e}><Check size={14}/>{e}</li>)}</ul></section>
      <section className="country-section"><div className="country-section-title"><div><span>WORTH THE JOURNEY</span><h2>Places to visit</h2></div></div><div className="dish-grid">{p.places.map(pl=><article className="dish-card" key={pl.n}><WikiImage title={pl.w} alt={pl.n} size={640}/><div><h3>{pl.n}</h3><p>{pl.d}</p><p className="best"><CalendarDays size={13}/> {pl.best}</p><a className="card-link" href={maps(`${pl.n} ${p.name}`)} target="_blank" rel="noreferrer"><MapPin size={12}/> Open in Google Maps</a></div></article>)}</div></section>
    </div></main>
}
