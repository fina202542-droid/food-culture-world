import { Globe2, Menu, Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import i18n from '../i18n'

const languages = [
 ['en','English'],['ja','日本語'],['zh','中文'],['zh-TW','繁體中文'],['es','Español'],['fr','Français'],
 ['de','Deutsch'],['ko','한국어'],['pt','Português'],['ar','العربية'],['hi','हिन्दी'],['ru','Русский']
]
export default function Header() {
 const { t } = useTranslation()
 const navigate = useNavigate()
 const { pathname } = useLocation()
 const [menuOpen,setMenuOpen] = useState(false)
 const [query,setQuery] = useState('')
 useEffect(()=>setMenuOpen(false),[pathname])
 const changeLanguage = e => { i18n.changeLanguage(e.target.value); localStorage.setItem('fcw-language',e.target.value) }
 const submit = e => { e.preventDefault(); navigate(`/countries?q=${encodeURIComponent(query)}`) }
 const items=[['/',t('home'),true],['/countries',t('countries')],['/food',t('food')],['/culture',t('culture')],['/travel',t('travel')],['/gallery',t('gallery')],['/favorites','Saved'],['/about',t('about',{defaultValue:'About'})],['/help',t('help',{defaultValue:'Help'})]]
 return <header className="site-header">
  <div className="header-inner">
   <Link to="/" className="brand"><span className="brand-mark">🌎</span><span>FOOD CULTURE <b>WORLD</b></span></Link>
   <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
   <nav className={menuOpen?'main-nav open':'main-nav'}>
    {items.map(([to,label,end])=><NavLink key={to} to={to} end={end}>{label}</NavLink>)}
    <NavLink to="/contact" className="nav-cta">{t('contact',{defaultValue:'Contact'})}</NavLink>
   </nav>
   <div className="header-actions"><label className="language-select"><Globe2 size={16}/><select aria-label="Choose language" value={i18n.language} onChange={changeLanguage}>{languages.map(([code,label])=><option key={code} value={code}>{label}</option>)}</select></label></div>
  </div>
  <form className="mobile-search" onSubmit={submit}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('search')}/></form>
 </header>
}
