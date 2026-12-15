import PageHero from '../components/PageHero'
import { site } from '../data/site'

const updated = 'December 15, 2026'
const contact = <a href={`mailto:${site.email}`}>{site.email}</a>

function LegalLayout({ kicker, title, intro, children }) {
  return <main><PageHero kicker={kicker} title={title} text={intro}/><section className="page-width section-tight legal-content">{children}<p className="legal-review-note"><strong>Notice:</strong> These pages describe the current website based on the project configuration provided. They are general information, not legal advice. The operator should confirm the applicable legal entity, business address, retention practices and local legal requirements before relying on them.</p></section></main>
}

export function Privacy(){ return <LegalLayout kicker="YOUR PRIVACY" title="Privacy Policy" intro="How Food Culture World handles information when you browse this website.">
  <p><strong>Last updated:</strong> {updated}</p>
  <h2>1. Website operator and contact</h2><p>This website is published under the name <strong>{site.name}</strong>. For privacy questions or requests, contact {contact}. The public website is currently hosted at <a href="https://food-culture-and-world.onrender.com/" target="_blank" rel="noreferrer">food-culture-and-world.onrender.com</a>. The publisher has not supplied a separate registered legal entity name or postal business address for publication.</p>
  <h2>2. Information stored in your browser</h2><p>The current website stores your language preference and saved countries or dishes in your browser's local storage so those choices remain available on that browser. This information is not currently submitted to a Food Culture World account database because this project does not include user accounts or a website backend.</p>
  <h2>3. Contact messages</h2><p>The contact form validates the fields in your browser and opens your email application using a pre-filled message addressed to {contact}. The website does not currently send the form to its own server or store submitted messages. Your email provider will process the message if you choose to send it.</p>
  <h2>4. Hosting, logs and third-party services</h2><p>The website is hosted by Render. Like most hosting providers, the hosting service may process technical request information and server logs to operate, secure and troubleshoot the service. Review Render's current privacy documentation for details. The website also links to or may load third-party resources such as map tiles and externally hosted images; those providers may receive technical information when your browser requests their content.</p>
  <h2>5. Cookies, analytics and advertising</h2><p>At the time of this update, this project does not contain an active Google Analytics integration or configured Google AdSense publisher ID. Advertising and analytics must not be treated as active merely because components or setup instructions exist in the source code. If these services are enabled later, this policy must be updated to identify the providers, purposes, technologies, retention and choices available to visitors. Where required, appropriate consent must be obtained before non-essential cookies or similar technologies are used.</p>
  <h2>6. Your choices and privacy requests</h2><p>You can clear this website's saved preferences and favourites by clearing the site's local storage in your browser. You may contact {contact} to ask a privacy question or make a request. Applicable rights depend on your location and the circumstances of processing. Please do not send sensitive personal information by ordinary email.</p>
  <h2>7. Children</h2><p>This website is a general food, culture and travel information resource and is not intended to collect personal information from children. If you believe a child has provided personal information to the publisher, contact us.</p>
  <h2>8. Changes</h2><p>This policy may be updated when website features, providers or legal requirements change. The revision date above indicates the latest stated update.</p>
  <h2>9. Contact</h2><p>Privacy questions: {contact}.</p>
</LegalLayout> }

export function Terms(){ return <LegalLayout kicker="SITE TERMS" title="Terms of Use" intro="Terms for accessing and using Food Culture World.">
  <p><strong>Last updated:</strong> {updated}</p>
  <h2>1. About this website</h2><p>Food Culture World is an online informational resource about food, culture and travel. The public website is currently available at <a href="https://food-culture-and-world.onrender.com/" target="_blank" rel="noreferrer">food-culture-and-world.onrender.com</a>. Questions can be sent to {contact}.</p>
  <h2>2. Informational purpose; no professional advice</h2><p>Content is provided for general educational and travel-planning purposes. Recipes, ingredients and preparation methods vary by region and household. Always check allergens, food safety, dietary requirements, local conditions, entry rules and official travel guidance independently. Nothing on this website is medical, nutritional, legal or travel-agent advice.</p>
  <h2>3. Accuracy and availability</h2><p>We aim to improve the website but do not warrant that every item is complete, accurate, current or error-free. Country coverage and depth may vary. Features, content and external links may change or become unavailable without notice.</p>
  <h2>4. Intellectual property and photographs</h2><p>Food Culture World branding and original text may be protected by applicable intellectual-property laws. Third-party photographs, maps, fonts and other assets remain subject to their respective owners' licences and terms. The presence of an image on this website does not grant visitors permission to reuse it. Obtain permission or confirm the applicable licence before reuse.</p>
  <h2>5. External links, advertising and affiliate relationships</h2><p>External websites are operated by third parties and are subject to their own terms and privacy practices. Food Culture World may display advertising, sponsored content or affiliate links in the future. Such relationships will be identified where applicable. A qualifying purchase or booking through an affiliate link may generate a commission for the publisher, without necessarily changing the price charged to you.</p>
  <h2>6. Acceptable use</h2><p>You must not attempt unauthorized access, interfere with the website's operation, introduce malicious code, misuse contact details, or use the website in a way that violates applicable law or third-party rights.</p>
  <h2>7. Liability</h2><p>To the extent permitted by applicable law, the website and its content are provided on an “as available” basis. Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by law, including any mandatory consumer rights that apply to you.</p>
  <h2>8. Changes and governing law</h2><p>These terms may be updated as the website develops. Applicable law and dispute procedures must be determined with regard to the publisher's actual place of establishment and mandatory laws applicable to visitors. No governing-law jurisdiction is specified here because the publisher's legal establishment details have not yet been provided.</p>
  <h2>9. Contact</h2><p>Questions about these terms: {contact}.</p>
</LegalLayout> }

export function AffiliateDisclosure(){ return <LegalLayout kicker="TRANSPARENCY" title="Affiliate Disclosure" intro="How commercial links and partnerships may support this free food and travel resource.">
  <p><strong>Last updated:</strong> {updated}</p>
  <h2>1. Affiliate relationships</h2><p>Food Culture World may participate in affiliate marketing programmes. If you follow a clearly identified affiliate link and make a qualifying purchase or booking, the publisher may earn a commission or referral fee. The amount and availability of any commission depend on the partner programme.</p>
  <h2>2. How links will be identified</h2><p>Affiliate links will be identified with a clear notice near the relevant recommendation, such as “Affiliate link” or “We may earn a commission”. Sponsored articles, paid placements, complimentary products and hosted experiences will be labelled separately where applicable.</p>
  <h2>3. Editorial approach</h2><p>Commercial relationships are not a guarantee of a positive review or recommendation. We aim to provide useful context and to distinguish paid placements from independent editorial content. Visitors should review the seller's or service provider's own terms, prices, availability and cancellation policies before purchasing.</p>
  <h2>4. Current status</h2><p>Publishing this disclosure does not mean that affiliate programmes have approved Food Culture World or that affiliate links are currently active. Only genuine tracking links issued by an approved programme will be used.</p>
  <h2>5. Questions</h2><p>For questions about a commercial relationship, contact {contact}.</p>
</LegalLayout> }

export function Advertise(){ return <LegalLayout kicker="WORK WITH US" title="Advertise with Food Culture World" intro="Reach readers exploring food traditions, cultural stories and travel ideas around the world.">
  <h2>Partnership opportunities</h2><ul><li>Clearly labelled sponsored destination or food features.</li><li>Display advertising placements, subject to availability and platform approval.</li><li>Relevant affiliate partnerships for cooking tools, food experiences and travel services.</li><li>Editorial collaborations with tourism boards, local guides, chefs and cultural organizations.</li></ul>
  <h2>Our standards</h2><p>Partnerships must be relevant to our audience. Paid content will be labelled. We do not sell guaranteed editorial praise, fabricated reviews or undisclosed placements.</p>
  <h2>Request a media kit</h2><p>We are building our audience and will share verified traffic and audience information when available. We do not publish invented visitor numbers or reach claims.</p>
  <p><a className="light-button" href={`mailto:${site.email}?subject=${encodeURIComponent('Food Culture World advertising inquiry')}`}>Discuss a partnership</a></p>
</LegalLayout> }
