# Food Culture World — Monetization launch guide

This release includes publisher contact details and updated transparency-page drafts for Food Culture World. It does **not** activate ads or affiliate links by itself. You must apply to each provider, be approved, and add your own IDs / tracked URLs.

## 1. Recommended revenue mix

1. **Display advertising:** Apply to Google AdSense after the site has a custom domain, useful original content, working navigation, contact details, privacy policy and terms. Approval and revenue are not guaranteed. Avoid thin, duplicated, placeholder or unreviewed pages.
2. **Relevant affiliate links:** Start with kitchen tools and ingredients on recipe pages, then accommodation, cooking classes and food tours on travel pages. Apply directly to programs that accept your country, site and audience. Read each program's current rules before publishing links.
3. **Sponsored editorial:** Offer clearly labelled destination features, recipe collaborations and tourism / cultural organization partnerships. Do not promise positive reviews or hide payment relationships.
4. **Digital products later:** Consider downloadable food maps, recipe collections or travel-planning guides only after you have an audience and rights to all included content and images.

## 2. Configure AdSense

1. The current public address is https://food-culture-and-world.onrender.com/. This is a Render-hosted subdomain, not a custom domain you own. For a long-term brand and AdSense setup, consider purchasing and connecting a custom domain, then publish over HTTPS.
2. Review the updated privacy, terms and affiliate disclosure drafts. The supplied public contact is fina202542@st.forum.ac.jp. The publisher has not supplied a registered legal entity name or postal business address; confirm and add those details if required. Confirm actual hosting, data and third-party service practices and obtain appropriate legal review.
3. Publish original, useful and fact-checked articles. Correct the content inventory and remove incomplete or placeholder pages from indexing until ready.
4. Apply through Google AdSense and follow the current site verification instructions in your AdSense account.
5. After approval, copy your publisher ID and ad-unit slot ID into a local `.env` file based on `.env.example`:

   ```env
   VITE_ADSENSE_CLIENT=ca-pub-your-real-id
   VITE_ADSENSE_SLOT_DEFAULT=your-real-slot-id
   ```

6. Rebuild and redeploy. Do not use sample IDs. AdSlot remains hidden unless both values exist.
7. Follow Google's current consent requirements. In regions where Google requires a certified consent-management platform, use an approved CMP; this site's starter privacy page or a simple banner is not a substitute.
8. If required by your account, publish the exact `ads.txt` record supplied by AdSense. Never guess the publisher record.

## 3. Configure affiliate links

1. Apply to an affiliate program and wait for approval.
2. Create tracked links only through the program's official dashboard.
3. Put the full HTTPS URLs into `.env`:

   ```env
   VITE_AFFILIATE_KITCHEN_URL=https://your-approved-tracked-link
   VITE_AFFILIATE_STAYS_URL=https://your-approved-tracked-link
   VITE_AFFILIATE_EXPERIENCES_URL=https://your-approved-tracked-link
   ```

4. The resource cards appear only when a valid HTTPS URL is configured. They include `rel="sponsored nofollow"` and a commission disclosure.
5. Add disclosures close to every affiliate recommendation, in the Affiliate Disclosure page, and in any language in which affiliate content is presented.

## 4. Before launch checklist

- [ ] Buy / connect a domain and enable HTTPS.
- [ ] Set up a business email address you control; replace the demo contact address if it is not yours.
- [ ] Verify all country and dish counts. Do not advertise 195 complete researched guides if only a subset is researched.
- [ ] Review every recipe, translation, cultural statement and travel detail with reliable sources.
- [ ] Audit image licences and attribution. A remote image appearing on the site does not mean it is licensed for commercial use.
- [ ] Publish accurate privacy, terms, affiliate and sponsored-content disclosures.
- [ ] Add a compliant consent-management platform before enabling ad / analytics technologies where required.
- [ ] Test mobile layout, accessibility, page speed, broken links and search indexing.
- [ ] Add analytics only after configuring privacy notices and consent where required.
- [ ] Keep a record of affiliate approvals, ad account details, image licences and sponsored agreements.
- [ ] Connect a real backend before adding user accounts, comments, reviews, newsletters or collecting visitor submissions.

## 5. Important implementation limits

- Ads are disabled until real AdSense IDs are supplied.
- Affiliate cards are hidden until real approved HTTPS tracking URLs are supplied.
- This project has no backend, user accounts, payment processing, newsletter database or analytics integration.
- Privacy / Terms pages are starter templates and need operator-specific legal review.
- Ad revenue depends on qualified traffic, geography, content quality, advertiser demand and provider approval. There is no guaranteed income.
