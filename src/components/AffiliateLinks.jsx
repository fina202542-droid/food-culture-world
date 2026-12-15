import { ExternalLink } from 'lucide-react'

// Add only real, approved affiliate URLs. Empty values intentionally hide a link.
const links = [
  { key: 'kitchen', title: 'Kitchen tools & ingredients', description: 'Find useful tools for trying traditional recipes at home.', url: import.meta.env.VITE_AFFILIATE_KITCHEN_URL },
  { key: 'stays', title: 'Places to stay', description: 'Explore accommodation options for your next food-focused trip.', url: import.meta.env.VITE_AFFILIATE_STAYS_URL },
  { key: 'experiences', title: 'Local food experiences', description: 'Look for cooking classes, food tours and local experiences.', url: import.meta.env.VITE_AFFILIATE_EXPERIENCES_URL }
]
export default function AffiliateLinks({ compact = false }) {
  const active = links.filter(item => item.url && /^https:\/\//i.test(item.url))
  if (!active.length) return null
  return <section className={`affiliate-panel ${compact ? 'compact' : ''}`}>
    <div className="affiliate-heading"><span className="section-kicker">PLAN YOUR NEXT DISCOVERY</span><h2>Useful resources</h2><p>Some links may be affiliate links. We may earn a commission if you make a qualifying purchase, at no extra cost to you.</p></div>
    <div className="affiliate-grid">{active.map(item => <a key={item.key} href={item.url} target="_blank" rel="sponsored nofollow noopener noreferrer" className="affiliate-card"><strong>{item.title}</strong><span>{item.description}</span><small>Visit partner <ExternalLink size={12}/></small></a>)}</div>
  </section>
}
