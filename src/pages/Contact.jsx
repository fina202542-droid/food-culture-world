import { useState } from 'react'
import { Clock, Mail, MapPin } from 'lucide-react'
import { site } from '../data/site'
import PageHero from '../components/PageHero'
const topics=['General question','Suggest content','Report a correction','Partnership','Technical problem']
export default function Contact(){
  const [f,setF]=useState({name:'',email:'',topic:topics[0],message:''})
  const [err,setErr]=useState({}); const [sent,setSent]=useState(false)
  const set=k=>e=>setF({...f,[k]:e.target.value})
  const submit=e=>{
    e.preventDefault()
    const er={}
    if(f.name.trim().length<2) er.name='Please enter your name.'
    if(!/^\S+@\S+\.\S+$/.test(f.email)) er.email='Please enter a valid email.'
    if(f.message.trim().length<10) er.message='Message should be at least 10 characters.'
    setErr(er); if(Object.keys(er).length) return
    // No backend yet: opens the visitor's email app with the message filled in.
    const body=`${f.message}\n\n— ${f.name} (${f.email})`
    window.location.href=`mailto:${site.email}?subject=${encodeURIComponent(`[${f.topic}] Food Culture World`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return <main>
    <PageHero kicker="CONTACT" title="Get in touch" text="Questions, ideas or corrections — we would love to hear from you."/>
    <section className="page-width section-tight contact-split">
      <div className="contact-info">
        <div><Mail/><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
        <div><Clock/><span>Response time</span><p>{site.hours}</p></div>
        <div><MapPin/><span>Where we are</span><p>{site.address}</p></div>
      </div>
      <form className="contact-form" onSubmit={submit} noValidate>
        {sent&&<div className="notice">Your email app should have opened with your message. If it did not, write to <a href={`mailto:${site.email}`}>{site.email}</a>.</div>}
        <label>Name<input value={f.name} onChange={set('name')} autoComplete="name"/>{err.name&&<small>{err.name}</small>}</label>
        <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email"/>{err.email&&<small>{err.email}</small>}</label>
        <label>Topic<select value={f.topic} onChange={set('topic')}>{topics.map(t=><option key={t}>{t}</option>)}</select></label>
        <label>Message<textarea rows="6" value={f.message} onChange={set('message')}/>{err.message&&<small>{err.message}</small>}</label>
        <button className="light-button" type="submit">Send message</button>
      </form>
    </section>
  </main>
}
