import { useMemo, useState } from 'react'
import { ArrowRight, Camera, Compass, Landmark, MapPin, Search, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { featuredCountries, popularFoods, countryDirectory } from '../data/featured'
import WorldMap from '../components/WorldMap'
import CountryCard from '../components/CountryCard'
import AdSlot from '../components/AdSlot'
import { Link, useNavigate } from 'react-router-dom'

export default function Home() {
 const { t } = useTranslation()
 const navigate = useNavigate()
 const [query,setQuery] = useState('')
 const filtered = useMemo(()=>countryDirectory.filter(c=>`${c.name} ${c.localName} ${c.code}`.toLowerCase().includes(query.toLowerCase())),[query])
 const countryByCode = useMemo(()=>new Map(featuredCountries.map(c=>[c.code,c])),[])
 return <><main>
  <section className="hero">
   <div className="hero-image"></div><div className="hero-vignette"></div>
   <div className="hero-content page-width"><div className="eyebrow"><span className="eyebrow-line"></span>{t('explore')}<span className="eyebrow-line"></span></div>
    <h1>{t('hero')}</h1><p>{t('intro')}</p>
    <form className="hero-search" onSubmit={e=>{e.preventDefault();navigate(`/countries?q=${encodeURIComponent(query)}`)}}><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('search')}/><button aria-label="Search"><ArrowRight size={19}/></button></form>
    <div className="hero-stats"><div><strong>195</strong><span>{t('countriesCount')}</span></div><i></i><div><strong>12</strong><span>{t('languagesCount')}</span></div><i></i><div><strong>∞</strong><span>{t('global')}</span></div></div>
   </div>
   <div className="hero-bottom-note"><span>01 / 195</span><span>ONE WORLD · ENDLESS STORIES</span></div>
  </section>
  <AdSlot className="page-width"/>
  <section className="section page-width" id="explore">
   <div className="section-heading"><div><span className="section-kicker">THE WORLD IS YOURS</span><h2>{t('exploreCountries')}</h2><p>Find a country and uncover the flavours, stories and places that make it unique.</p></div><span className="section-index">01 — EXPLORE</span></div>
   <div className="map-intro"><div><span className="map-intro-dot"></span> SELECT A DESTINATION</div><span>Move around the map · Select a marker to explore</span></div>
   <WorldMap/>
   <div className="country-grid">{filtered.length?filtered.slice(0,12).map(c=>{
    const detailed=countryByCode.get(c.code)
    return detailed ? <CountryCard key={c.code} country={detailed}/> : <Link key={c.code} to={`/country/${c.code}`} className="directory-card"><span className="directory-flag">{c.flag}</span><div><strong>{c.name}</strong><small>{c.localName}</small></div><span className="directory-arrow">↗</span></Link>
   }):<p className="empty-state">{t('noResults')}</p>}</div><p className="directory-note">Showing {Math.min(filtered.length,12)} of {filtered.length} matching countries · <Link to="/countries" className="card-link">View all 195 →</Link></p>
  </section>
  <section className="section food-section" id="food"><div className="page-width">
   <div className="section-heading"><div><span className="section-kicker">A TASTE OF EVERYWHERE</span><h2>{t('popularFood')}</h2><p>Every dish tells a story. Start with a taste of somewhere new.</p></div><span className="section-index">02 — FOOD</span></div>
   <div className="food-grid">{popularFoods.map((food,i)=><Link to="/food" className="food-card" key={food.name}><div className="food-image-wrap"><img src={food.image} alt={food.name} loading="lazy"/><span className="food-number">0{i+1}</span></div><div className="food-card-info"><div><h3>{food.name}</h3><p>{food.flag} {food.country}</p></div><span className="food-arrow"><ArrowRight size={18}/></span></div></Link>)}</div>
   <div className="center" style={{marginTop:28}}><Link to="/food" className="light-button">See all food <ArrowRight size={16}/></Link></div>
  </div></section>
  <section className="section page-width discover-section" id="discover">
   <div className="section-heading"><div><span className="section-kicker">GO BEYOND THE PLATE</span><h2>{t('discoverMore')}</h2><p>Explore the traditions, destinations and moments behind every culture.</p></div><span className="section-index">03 — DISCOVER</span></div>
   <div className="discover-grid">
    <Link to="/culture" className="discover-card discover-culture"><div className="discover-icon"><Landmark/></div><div><span>HERITAGE & PEOPLE</span><h3>{t('traditions')}</h3><p>{t('traditionsText')}</p></div><ArrowRight className="discover-arrow"/></Link>
    <Link to="/travel" className="discover-card discover-travel"><div className="discover-icon"><Compass/></div><div><span>PLACES & EXPERIENCES</span><h3>{t('destinations')}</h3><p>{t('destinationsText')}</p></div><ArrowRight className="discover-arrow"/></Link>
    <Link to="/gallery" className="discover-card discover-gallery"><div className="discover-icon"><Camera/></div><div><span>VISUAL JOURNEYS</span><h3>{t('gallery')}</h3><p>{t('galleryText')}</p></div><ArrowRight className="discover-arrow"/></Link>
   </div>
  </section>
  <section className="closing-banner"><div className="page-width closing-inner"><Sparkles/><h2>One world. Many cultures.<br/><em>Endless flavours.</em></h2><p>Your next discovery is just around the corner.</p><Link to="/countries" className="light-button">Start exploring <ArrowRight size={17}/></Link></div></section>
 </main></>
}