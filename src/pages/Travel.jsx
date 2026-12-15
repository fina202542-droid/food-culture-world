import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ExternalLink, CalendarDays } from 'lucide-react'
import { profiles } from '../data/profiles'
import CountryFilter from '../components/CountryFilter'
import PageHero from '../components/PageHero'
import WikiImage from '../components/WikiImage'
import AdSlot from '../components/AdSlot'
import AffiliateLinks from '../components/AffiliateLinks'
const maps=q=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export default function Travel(){
  const [c,setC]=useState('ALL'); const list=profiles.filter(p=>c==='ALL'||p.code===c)
  return <main>
    <PageHero kicker="PLACES & EXPERIENCES" title="Travel Destinations" text="Landmark places with real photos, the best time to go and a map link for each.">
      <CountryFilter value={c} onChange={setC}/></PageHero>
    <AdSlot className="page-width"/>
    <section className="page-width section-tight">{list.map(p=><div className="country-section" key={p.code}>
      <div className="country-section-title"><span className="big-flag">{p.flag}</span><div><span>{p.continent.toUpperCase()}</span><h2>{p.name}</h2></div><Link className="card-link" to={`/country/${p.code}`}>Full guide →</Link></div>
      <div className="dish-grid">{p.places.map(pl=><article className="dish-card" key={pl.n}><WikiImage title={pl.w} alt={pl.n} size={640}/><div><h3>{pl.n}</h3><p>{pl.d}</p><p className="best"><CalendarDays size={13}/> {pl.best}</p><a className="card-link" href={maps(`${pl.n} ${p.name}`)} target="_blank" rel="noreferrer"><MapPin size={12}/> Open in Google Maps <ExternalLink size={11}/></a></div></article>)}</div></div>)}
      <AffiliateLinks/>
      <p className="directory-note">Opening seasons, ticket rules and entry requirements change, so please check official sources before you travel.</p>
    </section>
  </main>
}
