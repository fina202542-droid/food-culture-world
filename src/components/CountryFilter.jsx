import { profiles } from '../data/profiles'
const order=['Africa','Asia','Europe','North America','South America','Oceania']
const main=p=>p.continent.split('/')[0].trim()
export default function CountryFilter({value,onChange}){
  const groups=order.map(c=>[c,profiles.filter(p=>main(p)===c).sort((a,b)=>a.name.localeCompare(b.name))]).filter(([,l])=>l.length)
  return <label className="country-select"><span>Country</span><select value={value} onChange={e=>onChange(e.target.value)}>
    <option value="ALL">All countries ({profiles.length})</option>
    {groups.map(([c,l])=><optgroup key={c} label={c}>{l.map(p=><option key={p.code} value={p.code}>{p.flag} {p.name}</option>)}</optgroup>)}
  </select></label>
}
