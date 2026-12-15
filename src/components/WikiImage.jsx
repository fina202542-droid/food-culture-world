import { useEffect, useRef, useState } from 'react'
// Loads the lead photo of a Wikipedia article (a Wikimedia Commons image) and shows a credit link.
const cache = new Map()
function load(title){
  if(!cache.has(title)) cache.set(title, fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
    .then(r=>r.ok?r.json():Promise.reject()).then(j=>({thumb:j.thumbnail?.source,page:j.content_urls?.desktop?.page,original:j.originalimage?.source})).catch(()=>null))
  return cache.get(title)
}
export function useWiki(title,enabled=true){
  const [data,setData]=useState(undefined)
  useEffect(()=>{ if(!enabled) return; let ok=true; load(title).then(d=>ok&&setData(d)); return()=>{ok=false}},[title,enabled])
  return data
}
export default function WikiImage({ title, alt, size=960, credit=true, className='' }){
  const ref=useRef(null)
  const [seen,setSeen]=useState(false)
  useEffect(()=>{
    const el=ref.current; if(!el||seen) return
    if(!('IntersectionObserver' in window)){ setSeen(true); return }
    const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ setSeen(true); io.disconnect() } },{rootMargin:'300px'})
    io.observe(el); return()=>io.disconnect()
  },[seen])
  const d=useWiki(title,seen)
  const [failed,setFailed]=useState(false)
  const src=d?.thumb ? d.thumb.replace(/\/\d+px-/,`/${size}px-`) : null
  return <figure ref={ref} className={`wiki-img ${className}`}>
    {d===undefined ? <div className="wiki-ph pulse"/> : (!src||failed) ? <div className="wiki-ph">📷<small>Photo unavailable</small></div> :
      <img src={src} alt={alt||title} loading="lazy" onError={e=>{ if(d.thumb && e.currentTarget.src!==d.thumb) e.currentTarget.src=d.thumb; else setFailed(true) }}/>}
    {credit&&d?.page&&<figcaption><a href={d.page} target="_blank" rel="noreferrer">Photo: Wikipedia / Wikimedia Commons</a></figcaption>}
  </figure>
}
