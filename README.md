# Food Culture World — React Full Directory Edition

## Run locally
Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```
Open the localhost URL shown by Vite (normally http://localhost:5173).

## Pages
- `/` Home · `/countries` full directory + map + search/filter · `/country/:code` country page
- `/food` · `/culture` · `/travel` · `/gallery` (lightbox)
- `/about` · `/help` (services + searchable FAQ) · `/contact` (validated form)
- Contact email, address and FAQ text are edited in `src/data/site.js`
- The contact form has no backend: it opens the visitor's email app with the message filled in.

## Real content & photos
- `src/data/profiles.js` holds researched profiles for 12 countries (Japan, Nepal, Italy, India, France, Mexico, Thailand, Türkiye, Morocco, Peru, South Korea, Spain): dishes, culture, etiquette, places and best times.
- Photos are the lead images of the matching Wikipedia articles (Wikimedia Commons), loaded live with a credit link. To add a country, copy an entry and set `w` to the Wikipedia article title for each dish/place.
- Each photo keeps its own Commons licence; check it before reusing.

## Included in this version
- React + Vite application
- Original dark navy / warm gold visual design
- 195-country directory (193 UN member states plus the Holy See and State of Palestine)
- Clickable country boundaries using Leaflet + World Atlas TopoJSON
- Country search across the full directory
- Country pages for every directory entry
- Curated sample profiles for Japan, Nepal, Italy, India, France and Mexico
- 12-language interface selector
- Food image gallery and responsive layout
- Google Maps search links for country and place discovery

## Important content accuracy note
The 195 countries are all present in the directory and clickable on the map. Six countries currently have sample editorial food/culture/place profiles. The other 189 have working country pages and Google Maps links, but their dish histories, culture, destinations, activities and verified photos still need researched content. The app deliberately does not invent those details. The language selector translates the interface; it does not yet translate every country article.

## Map and external services
The world map boundaries are bundled through the `world-atlas` package. OpenStreetMap tiles and remote Unsplash photos need an internet connection. Google Maps links open search results and do not require an API key. An API key is needed only for advanced embedded Google Maps functionality.

## Next production steps
1. Research and add country-specific editorial content and citations.
2. Add full translations for all article content.
3. Add an image-management workflow with usage rights and attribution.
4. Add a backend, database, admin editor and user accounts if needed.
