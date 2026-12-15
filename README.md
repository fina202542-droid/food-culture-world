# Food Culture World

A React + Vite food, culture and travel discovery website. This project is an upgrade of the supplied v7/99-country project and keeps its existing visual identity and country content.

## Current features

- 195-country directory with searchable country listings and an interactive world map.
- 99 researched country profiles in `src/data/profiles.js`.
- Separate Home, Countries, Country, Food, Culture, Travel, Gallery, About, Help, Contact and Saved pages.
- Country guide sections for dishes, culture, etiquette and destinations.
- Food discovery search across dish names, descriptions, countries and continents; filter by country and sort results.
- Save/unsave country guides and dishes; the Saved page keeps a personal collection in the current browser using localStorage.
- 12-language interface selector (English, Japanese, Simplified/Traditional Chinese, Spanish, French, German, Korean, Portuguese, Arabic, Hindi and Russian).
- Wikimedia/Wikipedia image component and Google Maps search links.
- Responsive layouts for desktop and mobile.

## Important content notes

The 195-country directory and the researched country profiles are different things. The current dataset contains 99 researched profiles. Those profiles currently contain four dishes each (396 dish entries total); the project does not yet meet a five-dish-per-profile editorial target. Do not treat directory placeholders as researched country guides. Recipe ingredient quantities and step-by-step recipes, user accounts, server-backed reviews, cloud-synced favourites, and a secure multi-user admin CMS are not implemented in this frontend-only version.

Favourites are stored only in the visitor's local browser. They are not an account feature and will not sync to another device. Contact form delivery uses the visitor's email application; it does not submit to a server database.

## Requirements

- Node.js 20 or newer recommended
- npm

## Run locally

1. Extract the ZIP file.
2. Open the extracted `food-culture-world` folder in Visual Studio Code.
3. Open Terminal → New Terminal.
4. Install packages:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite, usually `http://localhost:5173/`.

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project structure

```text
src/
  components/   Shared layout, map, cards, image and favourites components
  data/         Country directory, researched profiles, translations and site content
  pages/        Separate page components for each website section
  App.jsx       Application routes
  main.jsx      React entry point
  styles.css    Global and responsive styling
```

## Editing content

- Country profiles: `src/data/profiles.js`
- Country directory: `src/data/countries.json` and `src/data/featured.js`
- Navigation and FAQ/service content: `src/data/site.js`
- Interface translations: `src/i18n.js`

Before publishing, verify cultural facts, recipe instructions, image licences, external links, accessibility and translations. Add a real backend and authentication before collecting personal information or accepting public submissions.


## Expanded food content (December 2026)

- 109 country profiles are included in the researched profile dataset.
- Each profile contains at least five traditional or locally significant food entries (545 dish entries total).
- 109 dishes currently include a home-style recipe guide with ingredient quantities and preparation steps. These are editorial home-cooking adaptations; recipes vary by household and region.
- Recipe guides are displayed in expandable sections on each country guide page.
- The other 436 dish entries currently have descriptions and photos but do not yet have full ingredient-and-step recipes. They should be completed in subsequent content batches rather than filled with invented recipes.
- The broader country directory remains separate from researched profiles; countries without a profile are labelled as in progress.

### Recipe content editing

Each recipe is stored inside its dish object in `src/data/profiles.js` using:

- `servings`: number of servings
- `ingredients`: array of ingredient strings with quantities
- `steps`: array of preparation steps

The country guide automatically renders a recipe accordion when a dish has a `recipe` object.


## Recipe coverage update

The 109 researched country profiles contain 545 dish entries. All 545 now have an expandable recipe section. The original 109 editorial recipes are preserved. The other 436 are clearly labelled simplified home-kitchen starting points, not definitive regional recipes; ingredients and techniques vary by household and locality. Review and refine these adaptations with reliable regional sources before treating them as authoritative.


## English / Japanese country-guide content

Country guide pages now include an English / 日本語 switch. The first reviewed Japanese editorial batch covers Japan, Nepal, Italy, India and France: country introductions, all five dish descriptions, culture notes, etiquette tips and destination summaries. Selected curated recipes also include Japanese ingredient and preparation translations.

For the other country profiles, the language switch remains available but the guide displays the English source text with a clear Japanese-translation-in-progress notice. Recipe ingredient and preparation translations are similarly labelled when not yet reviewed. This avoids presenting untranslated or guessed text as a completed translation.

To add another country, extend `src/data/japaneseContent.js` using the existing country-code structure. Add curated recipe translations to `japaneseRecipeTranslations` with keys in the form `COUNTRY_CODE|Dish name`.

## Japanese editorial content – release batch 2

This release adds reviewed Japanese guide content for Mexico (MEX), Thailand (THA), Türkiye (TUR), Morocco (MAR), Peru (PER), South Korea (KOR), Spain (ESP), Greece (GRC), Vietnam (VNM), and Brazil (BRA). Together with the first release batch, Japanese country-guide content now covers 15 of the 109 researched profiles.

Coverage in this release:
- Japanese country introductions, all five dish descriptions, culture notes, etiquette tips, and four destination descriptions for the 10 new countries.
- Japanese display names for all 50 dishes in those countries.
- Japanese ingredients and preparation steps for the featured fifth dish in each of the 10 new countries.
- Existing Japanese translations for Japan, Nepal, Italy, India, and France are preserved.

The other 94 researched country profiles are not yet translated. For the 40 other recipes in this new batch, and recipes in untranslated profiles, the page explicitly indicates when recipe text remains in English. Do not describe this release as a complete 109-country Japanese translation.

### Continue translation work
Add future reviewed country translations to `src/data/japaneseContentBatch3.js` and merge them in `src/data/japaneseContentAll.js`. Keep dish keys identical to `profiles.js` (`d.n`) and recipe keys in `ISO3|Dish Name` format.

## Japanese content expansion — batch 3

This release adds Japanese editorial content for 20 more country guides:
Egypt, Ethiopia, Indonesia, Lebanon, Argentina, Portugal, China, Germany, Australia, Russia, the United Kingdom, the United States, Canada, Nigeria, Kenya, South Africa, Ghana, Tanzania, Senegal, and Tunisia.

For these guides, Japanese content includes the country introduction, all five dish descriptions and dish names, three culture/tradition entries, four etiquette tips, and four destination descriptions with visit guidance. A Japanese ingredient list and preparation steps are also provided for the fifth dish in each guide.

The merged content module now exposes 35 Japanese country guides in total (the original 5 plus 10 from batch 2 plus 20 from batch 3) and 35 Japanese recipe translations. The remaining country guides and recipes are still awaiting translation; the site continues to show its existing English fallback notice where Japanese content is not yet available.

Recipe translations are practical home-style adaptations. Regional and household methods vary; they should not be presented as the only authentic version of a dish.

## Monetization-ready features (December 2026)

- Optional Google AdSense responsive ad slots are available on the home, food and travel pages. They remain hidden unless `VITE_ADSENSE_CLIENT` and `VITE_ADSENSE_SLOT_DEFAULT` are set to real IDs issued by an approved AdSense account.
- Affiliate resource cards are available on food and travel pages. They remain hidden until real HTTPS affiliate URLs are configured in `.env`.
- Added Privacy Policy, Terms of Use, Affiliate Disclosure and Advertise / Partnerships pages.
- Added a monetization setup and pre-launch checklist in `MONETIZATION_GUIDE.md` and a safe environment-variable template in `.env.example`.

These are implementation foundations, not approval or guaranteed income. Before activating ads, review Google's current publisher and consent requirements, use a suitable certified consent-management platform where required, replace legal starter text with operator-specific information and obtain appropriate review. Do not publish sample IDs or unapproved affiliate URLs. The project still has no backend, analytics, account system or payment processing.
