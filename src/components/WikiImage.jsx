import { useEffect, useState } from 'react'
// Loads the lead photo of a Wikipedia article (a Wikimedia Commons image) and shows a credit link.
const cache = new Map()
function load(title){
  if(!cache.has(title)) cache.set(title, fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
    .then(r=>r.ok?r.json():Promise.reject()).then(j=>({thumb:j.thumbnail?.source,page:j.content_urls?.desktop?.page,original:j.originalimage?.source})).catch(()=>null))
  return cache.get(title)
}
export function useWiki(title){
  const [data,setData]=useState(undefined)
  useEffect(()=>{let ok=true; load(title).then(d=>ok&&setData(d)); return()=>{ok=false}},[title])
  return data
}
export default function WikiImage({ title, alt, size=960, credit=true, className='' }){
  const d=useWiki(title)
  const [failed,setFailed]=useState(false)
  const src=d?.thumb ? d.thumb.replace(/\/\d+px-/,`/${size}px-`) : null
  return <figure className={`wiki-img ${className}`}>
    {d===undefined ? <div className="wiki-ph pulse"/> : (!src||failed) ? <div className="wiki-ph">📷<small>Photo unavailable</small></div> :
      <img src={src} alt={alt||title} loading="lazy" onError={e=>{ if(d.thumb && e.currentTarget.src!==d.thumb) e.currentTarget.src=d.thumb; else setFailed(true) }}/>}
    {credit&&d?.page&&<figcaption><a href={d.page} target="_blank" rel="noreferrer">Photo: Wikipedia / Wikimedia Commons</a></figcaption>}
  </figure>
}
