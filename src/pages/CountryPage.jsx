import { ArrowLeft, MapPin, Utensils, Landmark, Footprints, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { featuredCountries, countryDirectory } from '../data/featured'
import { profileByCode } from '../data/profiles'
import CountryGuide from './CountryGuide'
import FavoriteButton from '../components/FavoriteButton'

export default function CountryPage() {
 const { code } = useParams()
 const { t } = useTranslation()
 const profile = profileByCode[code]
 const country = featuredCountries.find(c=>c.code===code)
 const directoryCountry = countryDirectory.find(c=>c.code===code)
 if (profile) return <CountryGuide p={profile}/>
 if (!directoryCountry) return <><main className="not-found page-width"><h1>Country not found</h1><Link to="/countries">← {t('back')}</Link></main></>
 if (!country) return <><main className="country-page"><section className="country-hero directory-hero"><div className="page-width country-hero-content"><Link to="/countries" className="back-link"><ArrowLeft size={16}/>{t('back')}</Link><span className="country-continent">{directoryCountry.flag} WORLD COUNTRY DIRECTORY</span><h1>{directoryCountry.name}</h1><p>{t('localName')}: {directoryCountry.localName}</p><FavoriteButton item={{id:`country-${directoryCountry.code}`,type:'country',title:directoryCountry.name,subtitle:`${directoryCountry.flag} Country directory`,href:`/country/${directoryCountry.code}`,flag:directoryCountry.flag}}/><span className="content-status">Country listing is available · researched food and culture profile is being prepared</span><a className="light-button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(directoryCountry.name)}`} target="_blank" rel="noreferrer">{t('openMaps')} <ExternalLink size={16}/></a></div></section><div className="page-width country-content"><section className="country-section"><div className="country-section-title"><Utensils/><div><span>FOOD & HERITAGE</span><h2>Country profile in progress</h2></div></div><p className="profile-explainer">This country is included in the 195-country directory and can be opened from the world map. Its traditional dishes, cultural notes, destinations, activities and verified photographs will be added as researched editorial content. We are leaving these details unpublished rather than guessing or presenting inaccurate information.</p><a className="light-button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(directoryCountry.name)}`} target="_blank" rel="noreferrer">Explore {directoryCountry.name} on Google Maps <ExternalLink size={15}/></a></section></div></main></>
 const mapUrl=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(country.name)}`
 return <><main className="country-page">
  <section className="country-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(9,24,34,.9),rgba(9,24,34,.25)),url(${country.image})`}}><div className="page-width country-hero-content"><Link to="/countries" className="back-link"><ArrowLeft size={16}/>{t('back')}</Link><span className="country-continent">{country.flag} {country.continent.toUpperCase()}</span><h1>{country.name}</h1><p>{t('localName')}: {country.localName}</p><FavoriteButton item={{id:`country-${country.code}`,type:'country',title:country.name,subtitle:`${country.flag} ${country.continent}`,href:`/country/${country.code}`,flag:country.flag}}/><a className="light-button" href={mapUrl} target="_blank" rel="noreferrer">{t('openMaps')} <ExternalLink size={16}/></a></div></section>
  <div className="page-width country-content">
   <section className="country-section"><div className="country-section-title"><Utensils/><div><span>LOCAL FLAVOURS</span><h2>{t('famousFood')}</h2></div></div><div className="detail-grid">{country.foods.map((food,i)=><article className="detail-card" key={food.name}><span className="detail-number">0{i+1}</span><h3>{food.name}</h3><p>{food.detail}</p></article>)}</div></section>
   <section className="country-section"><div className="country-section-title"><Landmark/><div><span>PEOPLE & HERITAGE</span><h2>{t('traditions')}</h2></div></div><div className="tag-list">{country.culture.map(item=><span key={item}>{item}</span>)}</div></section>
   <section className="country-section"><div className="country-section-title"><MapPin/><div><span>WORTH THE JOURNEY</span><h2>{t('places')}</h2></div></div><div className="place-grid">{country.places.map(place=><a key={place} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place+' '+country.name)}`} target="_blank" rel="noreferrer"><MapPin size={17}/>{place}<ExternalLink size={14}/></a>)}</div></section>
   <section className="country-section"><div className="country-section-title"><Footprints/><div><span>MAKE IT MEMORABLE</span><h2>{t('activities')}</h2></div></div><ul className="activity-list">{country.activities.map(a=><li key={a}>{a}</li>)}</ul></section>
  </div>
 </main></>
}