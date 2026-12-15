import { profiles } from './profiles'
// Edit these to change contact details across the whole site.
export const site = {
  name: 'Food Culture World',
  email: 'fina202542@st.forum.ac.jp',
  address: 'Online publication · serving readers worldwide',
  hours: 'Replies within 2–3 working days'
}
export const faqs = [
  { q:'How many countries are on the site?', a:'The directory lists 195 countries: 193 UN member states plus the Holy See and the State of Palestine. Every one has its own page and is clickable on the world map.' },
  { q:'Why do only some countries have food and culture details?', a:`${profiles.length} countries have full guides so far: ${profiles.map(p=>p.name).join(', ')}. For the rest we deliberately show a placeholder rather than guess, until researched content is added.` },
  { q:'How do I change the language?', a:'Use the globe selector at the top right of any page. The interface is available in 12 languages. Country articles are currently English only.' },
  { q:'How does the map work?', a:'Hover over a country to see its name and click to open its page. Use the + / − buttons or drag to move around. The map needs an internet connection for tiles.' },
  { q:'Can I save favourite countries and dishes?', a:'Yes. Use the Save button on a country guide or dish card, then open Saved in the navigation. Saved items stay in this browser on this device.' },
  { q:'How do I find a specific country?', a:'Open the Countries page and use the search box, or filter by first letter. You can also type in the search bar on the home page.' },
  { q:'Can I suggest a dish, place or correction?', a:'Yes — please use the Contact page and choose "Suggest content" or "Report a correction".' },
  { q:'Are the photos mine to reuse?', a:'Photos are loaded from Unsplash for demonstration. Check each photo’s licence before reusing it elsewhere.' }
]
export const services = [
  { icon:'Globe2', title:'Country Directory', text:'Browse and search all 195 countries with local names and flags.', to:'/countries' },
  { icon:'Map', title:'Interactive World Map', text:'Click any country on the map to open its page instantly.', to:'/countries' },
  { icon:'Utensils', title:'Food Discovery', text:'Explore famous dishes and the stories behind them.', to:'/food' },
  { icon:'Landmark', title:'Culture Guides', text:'Learn about festivals, traditions and heritage.', to:'/culture' },
  { icon:'Compass', title:'Travel Inspiration', text:'Find places to visit and things to do, with Google Maps links.', to:'/travel' },
  { icon:'Languages', title:'12-Language Interface', text:'Switch the site language any time from the header.', to:'/help' }
]
