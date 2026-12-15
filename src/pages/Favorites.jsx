import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Trash2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import WikiImage from '../components/WikiImage'
import { readFavorites, toggleFavorite } from '../components/FavoriteButton'

export default function Favorites(){
  const [items,setItems]=useState(readFavorites)
  useEffect(()=>{const sync=()=>setItems(readFavorites());window.addEventListener('fcw-favorites-change',sync);return()=>window.removeEventListener('fcw-favorites-change',sync)},[])
  const remove=item=>{toggleFavorite(item);setItems(readFavorites())}
  return <main><PageHero kicker="YOUR PERSONAL COLLECTION" title="Saved favourites" text="Keep the dishes and country guides you want to come back to. Your collection is stored in this browser."/>
    <section className="page-width section-tight">
      <div className="saved-heading"><p>{items.length} saved {items.length===1?'item':'items'}</p>{items.length>0&&<button className="text-action" onClick={()=>{localStorage.removeItem('fcw-favorites-v1');window.dispatchEvent(new Event('fcw-favorites-change'));setItems([])}}><Trash2 size={15}/> Clear collection</button>}</div>
      {items.length===0?<div className="empty-state"><Heart size={34}/><h2>Your collection is empty</h2><p>Save a country or dish using the Save button and it will appear here.</p><Link className="light-button" to="/food">Discover food</Link></div>:<div className="saved-grid">{items.map(item=><article className="saved-card" key={item.id}>{item.image?<img src={item.image} alt=""/>:<div className="saved-placeholder">{item.flag||'🍽️'}</div>}<div><span className="eyebrow">{item.type==='country'?'COUNTRY GUIDE':'FOOD DISCOVERY'}</span><h3>{item.title}</h3><p>{item.subtitle}</p><div className="saved-actions">{item.href&&<Link to={item.href}>Open item →</Link>}<button onClick={()=>remove(item)}>Remove</button></div></div></article>)}</div>}
      <p className="privacy-note">Note: favourites are saved on this device and browser only. They are not synced between devices or accounts.</p>
    </section>
  </main>
}
