import { Link } from 'react-router-dom'
export default function NotFound(){
  return <main className="not-found page-width"><h1>404 — Page not found</h1><p>The page you are looking for does not exist.</p><Link to="/">← Back to home</Link></main>
}
