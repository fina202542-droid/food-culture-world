import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { profiles } from '../data/profiles'
import CountryFilter from '../components/CountryFilter'
import PageHero from '../components/PageHero'
import WikiImage from '../components/WikiImage'
import FavoriteButton from '../components/FavoriteButton'
import AdSlot from '../components/AdSlot'
import AffiliateLinks from '../components/AffiliateLinks'
export default function Food(){
  const [c,setC]=useState('ALL'),[query,setQuery]=useState(''),[sort,setSort]=useState('country')
  const dishes=useMemo(()=>profiles.flatMap(p=>p.dishes.map(d=>({...d,country:p.name,code:p.code,flag:p.flag,continent:p.continent}))).filter(d=>(c==='ALL'||d.code===c)&&`${d.n} ${d.d} ${d.country} ${d.continent}`.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='dish'?a.n.localeCompare(b.n):a.country.localeCompare(b.country)),[c,query,sort])
  return <main>
    <PageHero kicker="A TASTE OF EVERYWHERE" title="Food Around the World" text="Discover traditional dishes, explore their stories and save the flavours you want to try.">
      <CountryFilter value={c} onChange={setC}/></PageHero>
    <AdSlot className="page-width"/>
    <section className="page-width section-tight">
      <div className="food-tools"><label className="food-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search dishes, countries or ingredients…"/></label><label className="food-sort"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="country">Sort by country</option><option value="dish">Sort by dish name</option></select></label><span className="result-count">{dishes.length} dishes found</span></div>
      {dishes.length===0?<div className="empty-state"><h2>No dishes found</h2><p>Try another dish name or clear the country filter.</p><button className="light-button" onClick={()=>{setC('ALL');setQuery('')}}>Clear filters</button></div>:<div className="dish-grid">{dishes.map((d,i)=><article className="dish-card" key={`${d.code}-${d.n}`}><WikiImage title={d.w} alt={`${d.n}, ${d.country}`} size={640}/><div className="dish-card-body"><span className="dish-origin">{d.flag} {d.country}</span><h3>{d.n}</h3><p>{d.d}</p><div className="dish-card-footer"><Link className="card-link" to={`/country/${d.code}`}>Country guide →</Link><FavoriteButton item={{id:`dish-${d.code}-${d.n}`,type:'dish',title:d.n,subtitle:d.country,href:`/country/${d.code}`}}/></div></div></article>)}</div>}
      <AffiliateLinks compact/>
      <p className="content-disclaimer">Dish descriptions are available for countries with researched profiles. The wider 195-country directory is available on the Countries page.</p>
    </section>
  </main>
}
