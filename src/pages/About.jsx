import { Link } from 'react-router-dom'
import { Globe2, Heart, Languages, ShieldCheck } from 'lucide-react'
import { profiles } from '../data/profiles'
import PageHero from '../components/PageHero'
const values=[
 [Globe2,'Curiosity first','We believe food is the friendliest doorway into any culture.'],
 [ShieldCheck,'Accuracy over volume','We would rather show a placeholder than publish details we have not verified.'],
 [Languages,'Open to everyone','A 12-language interface so more people can explore in their own language.'],
 [Heart,'Respect','We describe traditions with care and credit the communities behind them.']
]
export default function About(){
  return <main>
    <PageHero kicker="ABOUT US" title="One world. Many cultures. Endless flavours." text="Food Culture World is a place to discover countries through what people eat, celebrate and visit."/>
    <section className="page-width section-tight about-split"><div><h2 className="h2">Our story</h2><p className="prose">We started with a simple idea: before you visit a country, you can already get to know it through its food. The site brings together an interactive world map, a directory of all 195 countries, and curated guides to dishes, traditions and destinations.</p><p className="prose">Today, {profiles.length} countries have full guides with dishes, culture and places and every other country has its own page, ready to be filled with researched content. We are growing the collection carefully, one country at a time.</p></div>
      <div className="stat-stack"><div><strong>195</strong><span>Countries listed</span></div><div><strong>12</strong><span>Interface languages</span></div><div><strong>{profiles.length}</strong><span>Full profiles so far</span></div></div></section>
    <section className="page-width section-tight"><h2 className="h2">What we stand for</h2><div className="values-grid">{values.map(([I,t,d])=><article className="detail-card" key={t}><I className="val-icon"/><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className="page-width section-tight center"><h2 className="h2">Want to help us grow?</h2><p className="prose">Suggest a dish, a festival or a correction.</p><Link to="/contact" className="light-button">Contact us</Link></section>
  </main>
}
