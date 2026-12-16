# Project rules

- The agent-immobilier page is the site's main page at `/`; the promoteur page lives at `/promoteur-immobilier`, and `/agent-immobilier` only redirects to `/`. Keep the header profession switch (a segmented Agent/Promoteur toggle, not a dropdown) ordered agent first, promoteur second, because the business now leads with the agent offer.
- SEO landing pages are data-driven: add entries to src/data/seoPages.ts (routes, footer links and tests derive from it) and add the URL to public/sitemap.xml; footer city links only become links when a matching page exists, to avoid 404s and thin duplicate pages.
- Keep Agent signup and login destinations separate in src/data/agentAccess.ts so trial CTAs never send new users to the existing-client login.
- Keep site translations in the lazy-loaded dictionaries under src/data/translations; LanguageContext validates the selected locale against the supported languages (unsupported saved choices fall back to French), while SiteTranslator localizes rendered page content so data-driven SEO pages and blog posts use the same system.
