import { useEffect } from 'react'

/**
 * AdSense slot. It renders nothing until real publisher and slot IDs are supplied
 * through the deployment environment. Never put placeholder IDs here.
 */
export default function AdSlot({ slot, label = 'Advertisement', className = '' }) {
  const client = import.meta.env.VITE_ADSENSE_CLIENT
  const slotId = slot || import.meta.env.VITE_ADSENSE_SLOT_DEFAULT
  const enabled = Boolean(client && slotId)

  useEffect(() => {
    if (!enabled) return
    const scriptId = 'fcw-adsense-script'
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.async = true
      script.crossOrigin = 'anonymous'
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`
      document.head.appendChild(script)
    }
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}) } catch (error) {
      console.warn('AdSense slot could not be initialized.', error)
    }
  }, [client, slotId, enabled])

  if (!enabled) return null
  return <aside className={`ad-slot ${className}`} aria-label={label}>
    <span className="ad-slot-label">{label}</span>
    <ins className="adsbygoogle" style={{ display: 'block', minHeight: 90 }} data-ad-client={client} data-ad-slot={slotId} data-ad-format="auto" data-full-width-responsive="true" />
  </aside>
}
