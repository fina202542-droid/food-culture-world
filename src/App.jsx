import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import CountryPage from './pages/CountryPage'
import Countries from './pages/Countries'
import Food from './pages/Food'
import Culture from './pages/Culture'
import Travel from './pages/Travel'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Help from './pages/Help'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Favorites from './pages/Favorites'
import { Privacy, Terms, AffiliateDisclosure, Advertise } from './pages/LegalPages'
export default function App(){
  return <Routes><Route element={<Layout/>}>
    <Route path="/" element={<Home/>}/>
    <Route path="/countries" element={<Countries/>}/>
    <Route path="/country/:code" element={<CountryPage/>}/>
    <Route path="/food" element={<Food/>}/>
    <Route path="/culture" element={<Culture/>}/>
    <Route path="/travel" element={<Travel/>}/>
    <Route path="/gallery" element={<Gallery/>}/>
    <Route path="/favorites" element={<Favorites/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/help" element={<Help/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/privacy" element={<Privacy/>}/>
    <Route path="/terms" element={<Terms/>}/>
    <Route path="/affiliate-disclosure" element={<AffiliateDisclosure/>}/>
    <Route path="/advertise" element={<Advertise/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>
}
