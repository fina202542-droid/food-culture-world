import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { profiles } from '../data/profiles'
import PageHero from '../components/PageHero'
import WikiImage from '../components/WikiImage'
export default function Culture(){
  return <main>
    <PageHero kicker="HERITAGE & PEOPLE" title="Culture & Traditions" text="Festivals, customs and etiquette, so you can travel and eat with respect."/>
    <section className="page-width section-tight">{profiles.map(p=><article className="culture-feature" key={p.code}>
      <WikiImage title={p.hero} alt={p.name} size={960}/>
      <div><span className="section-kicker">{p.flag} {p.continent.toUpperCase()}</span><h2 className="h2">{p.name}</h2><p className="prose">{p.intro}</p>
        <div className="culture-list">{p.culture.map(c=><div key={c.t}><h4>{c.t}</h4><p>{c.d}</p></div>)}</div>
        <h4 className="mini-title">Etiquette tips</h4><ul className="tips">{p.etiquette.map(e=><li key={e}><Check size={14}/>{e}</li>)}</ul>
        <Link className="card-link" to={`/country/${p.code}`}>Full {p.name} guide →</Link></div></article>)}
    </section>
  </main>
}
