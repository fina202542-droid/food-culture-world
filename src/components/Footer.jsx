import { Link } from 'react-router-dom'
import { site } from '../data/site'
export default function Footer(){
  return <footer className="site-footer"><div className="page-width footer-cols">
    <div><Link to="/" className="brand"><span className="brand-mark">🌎</span><span>FOOD CULTURE <b>WORLD</b></span></Link><p className="footer-about">Discover the world through food, culture and travel.</p></div>
    <div><h4>Explore</h4><Link to="/countries">Countries</Link><Link to="/food">Food</Link><Link to="/culture">Culture</Link><Link to="/travel">Travel</Link><Link to="/gallery">Gallery</Link></div>
    <div><h4>Company</h4><Link to="/about">About us</Link><Link to="/help">Help & services</Link><Link to="/contact">Contact</Link><Link to="/advertise">Advertise / Partnerships</Link></div>
    <div><h4>Get in touch</h4><a href={`mailto:${site.email}`}>{site.email}</a><span>{site.hours}</span></div>
  </div><div className="page-width footer-legal"><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms of use</Link><Link to="/affiliate-disclosure">Affiliate disclosure</Link></div><div className="page-width footer-bottom"><span>Made for curious people, everywhere.</span><span>© 2026 {site.name}</span></div></footer>
}
