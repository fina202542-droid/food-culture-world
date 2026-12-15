import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { countryDirectory, curatedCountryCodes } from '../data/featured'
import { profileByCode } from '../data/profiles'
const hasProfile = code => !!profileByCode[code] || curatedCountryCodes.has(code)
import PageHero from '../components/PageHero'
import WorldMap from '../components/WorldMap'

const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
export default function Countries(){
  const { t } = useTranslation()
  const [params,setParams] = useSearchParams()
  const query = params.get('q')||''
  const [letter,setLetter] = useState('')
  const [onlyProfiles,setOnlyProfiles] = useState(false)
  const [visible,setVisible] = useState(48)
  const list = useMemo(()=>countryDirectory.filter(c=>
    `${c.name} ${c.localName} ${c.code}`.toLowerCase().includes(query.toLowerCase()) &&
    (!letter||c.name.startsWith(letter)) && (!onlyProfiles||hasProfile(c.code))
  ),[query,letter,onlyProfiles])
  return <main>
    <PageHero kicker="COUNTRY DIRECTORY" title={t('exploreCountries')} text="All 195 countries in one place. Search, filter by letter, or click the map."/>
    <section className="page-width section-tight"><WorldMap/>
      <div className="filter-bar">
        <label className="search-box"><Search size={17}/><input value={query} onChange={e=>{setParams(e.target.value?{q:e.target.value}:{});setVisible(48)}} placeholder={t('search')}/></label>
        <label className="check"><input type="checkbox" checked={onlyProfiles} onChange={e=>setOnlyProfiles(e.target.checked)}/> Full profiles only</label>
      </div>
      <div className="letter-row"><button className={!letter?'on':''} onClick={()=>setLetter('')}>All</button>{letters.map(l=><button key={l} className={letter===l?'on':''} onClick={()=>{setLetter(l);setVisible(48)}}>{l}</button>)}</div>
      <div className="country-grid directory-grid">{list.slice(0,visible).map(c=><Link key={c.code} to={`/country/${c.code}`} className="directory-card"><span className="directory-flag">{c.flag}</span><div><strong>{c.name}</strong><small>{c.localName}{hasProfile(c.code)?' · full profile':''}</small></div><span className="directory-arrow">↗</span></Link>)}</div>
      {!list.length&&<p className="empty-state">{t('noResults')}</p>}
      <p className="directory-note">Showing {Math.min(visible,list.length)} of {list.length} countries</p>
      {visible<list.length&&<div className="center"><button className="light-button" onClick={()=>setVisible(v=>v+48)}>Load more</button></div>}
    </section>
  </main>
}
