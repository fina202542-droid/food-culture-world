import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { useNavigate } from 'react-router-dom'
import { countryDirectory } from '../data/featured'

const byNumeric = new Map(countryDirectory.map(c => [String(Number(c.numeric)), c]))
function FitWorld(){ const map=useMap(); useEffect(()=>{map.setView([18,5],1.35)},[map]); return null }
export default function WorldMap() {
 const navigate = useNavigate()
 const [selected,setSelected] = useState(null)
 const geo = useMemo(()=>feature(world,world.objects.countries),[])
 const collection = useMemo(()=>({
   ...geo,
   features: geo.features.map(f=>({...f,properties:{...f.properties,country:byNumeric.get(String(Number(f.id)))}}))
 }),[geo])
 const style = f => ({
   fillColor: f.properties.country ? '#355463' : '#263d49',
   weight: .65, opacity: 1, color: '#78909a', fillOpacity: f.properties.country ? .82 : .42
 })
 const onEachFeature = (f,layer) => {
   const c=f.properties.country
   if(!c) return
   layer.bindTooltip(`${c.flag} ${c.name}`,{sticky:true,direction:'top'})
   layer.on({
     mouseover:e=>e.target.setStyle({fillColor:'#c29b65',fillOpacity:1,weight:1.2,color:'#f0d9b5'}),
     mouseout:e=>e.target.setStyle(style(f)),
     click:()=>{setSelected(c);navigate(`/country/${c.code}`)}
   })
 }
 return <div className="map-shell">
  <MapContainer center={[18,5]} zoom={1.35} minZoom={1.2} maxZoom={7} scrollWheelZoom={false} worldCopyJump>
   <FitWorld/>
   <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
   <GeoJSON data={collection} style={style} onEachFeature={onEachFeature} />
  </MapContainer>
  <div className="map-overlay-label"><span className="live-dot"></span> CLICK ANY COUNTRY TO EXPLORE · 195 COUNTRIES</div>
 </div>
}