import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function CountryCard({ country }) {
 return <Link to={`/country/${country.code}`} className="country-card">
  <img src={country.image} alt={`${country.name} landscape`} loading="lazy"/>
  <div className="country-card-shade"></div><div className="country-card-content"><span>{country.flag} {country.continent}</span><h3>{country.name}</h3><span className="card-link">Explore country <ArrowUpRight size={15}/></span></div>
 </Link>
}