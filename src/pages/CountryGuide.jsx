import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, ExternalLink, MapPin, CalendarDays, Languages } from 'lucide-react'
import WikiImage from '../components/WikiImage'
import FavoriteButton from '../components/FavoriteButton'
import { japaneseContent, japaneseRecipeTranslations } from '../data/japaneseContentAll'

const maps=q=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export default function CountryGuide({p}){
  const [language,setLanguage]=useState('en')
  const ja=japaneseContent[p.code]
  const isJa=language==='ja'
  const t=(en,jp)=>isJa && jp ? jp : en

  return <main className="country-page">
    <section className="guide-hero"><div className="page-width guide-hero-in"><div>
      <Link to="/countries" className="back-link"><ArrowLeft size={16}/>{t('Back to countries','国一覧に戻る')}</Link>
      <span className="country-continent">{p.flag} {p.continent.toUpperCase()}</span><h1>{p.name}</h1>
      <div className="guide-language" aria-label="Content language">
        <Languages size={16}/>
        <button type="button" className={language==='en'?'active':''} onClick={()=>setLanguage('en')}>English</button>
        <button type="button" className={language==='ja'?'active':''} onClick={()=>setLanguage('ja')}>日本語</button>
      </div>
      <p className="prose">{isJa && ja ? ja.intro : p.intro}</p>
      {isJa && !ja && <p className="translation-notice">この国の日本語コンテンツは準備中です。現在は英語の情報を表示しています。</p>}
      <div className="guide-actions"><a className="light-button" href={maps(p.name)} target="_blank" rel="noreferrer">{t('Open in Google Maps','Google マップで開く')} <ExternalLink size={15}/></a><FavoriteButton item={{id:`country-${p.code}`,type:'country',title:p.name,subtitle:`${p.flag} ${p.continent}`,href:`/country/${p.code}`,flag:p.flag}}/></div>
    </div><WikiImage title={p.hero} alt={p.name} size={960}/></div></section>
    <div className="page-width country-content">
      <section className="country-section"><div className="country-section-title"><div><span>LOCAL FLAVOURS</span><h2>{t('What to eat','伝統料理')}</h2></div></div>
        <div className="dish-grid">{p.dishes.map((d,i)=>{
          const recipeJa=japaneseRecipeTranslations[`${p.code}|${d.n}`]
          return <article className="dish-card" key={d.n}><WikiImage title={d.w} alt={d.n} size={640}/><div className="dish-card-body">
            <h3>{isJa && ja?.dishNames?.[d.n] ? ja.dishNames[d.n] : d.n}</h3><p>{isJa && ja?.dishes?.[d.n] ? ja.dishes[d.n] : d.d}</p>
            {d.recipe ? <details className="recipe-details"><summary>{t('View home-style recipe','家庭で作るレシピを見る')}</summary><div className="recipe-content">
              <p className="recipe-servings">{t(`Makes ${d.recipe.servings} servings · Regional versions may vary`,`${d.recipe.servings}人分 · 地域や家庭によって作り方は異なります`)}</p>
              {d.recipe.note && <p className="recipe-note">{d.recipe.note}</p>}
              {isJa && !recipeJa && <p className="translation-notice">このレシピの材料と手順は現在英語で表示しています。</p>}
              <h4>{t('Ingredients','材料')}</h4><ul>{(isJa && recipeJa ? recipeJa.ingredients : d.recipe.ingredients).map((item,i)=><li key={i}>{item}</li>)}</ul>
              <h4>{t('Preparation','作り方')}</h4><ol>{(isJa && recipeJa ? recipeJa.steps : d.recipe.steps).map((step,i)=><li key={i}>{step}</li>)}</ol>
            </div></details> : <p className="recipe-pending">{t('Detailed recipe coming soon.','詳しいレシピは準備中です。')}</p>}
            <FavoriteButton item={{id:`dish-${p.code}-${d.n}`,type:'dish',title:d.n,subtitle:p.name,href:`/country/${p.code}`}}/>
          </div></article>
        })}</div>
      </section>
      <section className="country-section"><div className="country-section-title"><div><span>PEOPLE & HERITAGE</span><h2>{t('Culture & traditions','文化と伝統')}</h2></div></div>
        <div className="culture-list wide">{p.culture.map((c,i)=><div key={c.t}><h4>{isJa && ja?.culture?.[i] ? ja.culture[i][0] : c.t}</h4><p>{isJa && ja?.culture?.[i] ? ja.culture[i][1] : c.d}</p></div>)}</div>
        <h4 className="mini-title">{t('Etiquette tips','マナー')}</h4><ul className="tips">{p.etiquette.map((e,i)=><li key={e}><Check size={14}/>{isJa && ja?.etiquette?.[i] ? ja.etiquette[i] : e}</li>)}</ul>
      </section>
      <section className="country-section"><div className="country-section-title"><div><span>WORTH THE JOURNEY</span><h2>{t('Places to visit','おすすめの観光地')}</h2></div></div>
        <div className="dish-grid">{p.places.map((pl,i)=><article className="dish-card" key={pl.n}><WikiImage title={pl.w} alt={pl.n} size={640}/><div><h3>{isJa && ja?.places?.[i] ? ja.places[i][0] : pl.n}</h3><p>{isJa && ja?.places?.[i] ? ja.places[i][1] : pl.d}</p><p className="best"><CalendarDays size={13}/> {isJa && ja?.places?.[i] ? ja.places[i][2] : pl.best}</p><a className="card-link" href={maps(`${pl.n} ${p.name}`)} target="_blank" rel="noreferrer"><MapPin size={12}/> {t('Open in Google Maps','Google マップで開く')}</a></div></article>)}</div>
      </section>
    </div></main>
}
