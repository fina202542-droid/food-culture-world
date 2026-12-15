export default function PageHero({ kicker, title, text, children }){
  return <section className="page-hero"><div className="page-width"><span className="section-kicker">{kicker}</span><h1>{title}</h1>{text&&<p>{text}</p>}{children}</div></section>
}
