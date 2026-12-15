import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'

const KEY = 'fcw-favorites-v1'
export function readFavorites(){
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}
export function toggleFavorite(item){
  const current = readFavorites()
  const exists = current.some(x => x.id === item.id)
  const next = exists ? current.filter(x => x.id !== item.id) : [...current, item]
  localStorage.setItem(KEY, JSON.stringify(next))
  window.dispatchEvent(new Event('fcw-favorites-change'))
  return !exists
}
export default function FavoriteButton({ item, className = '' }){
  const [saved,setSaved] = useState(false)
  useEffect(()=>{
    const sync=()=>setSaved(readFavorites().some(x=>x.id===item.id))
    sync(); window.addEventListener('fcw-favorites-change',sync)
    window.addEventListener('storage',sync)
    return ()=>{window.removeEventListener('fcw-favorites-change',sync);window.removeEventListener('storage',sync)}
  },[item.id])
  return <button type="button" className={`favorite-button ${saved?'saved':''} ${className}`} onClick={()=>setSaved(toggleFavorite(item))} aria-pressed={saved} aria-label={saved?'Remove from saved items':'Save item'} title={saved?'Saved':'Save for later'}><Heart size={16} fill={saved?'currentColor':'none'}/><span>{saved?'Saved':'Save'}</span></button>
}
