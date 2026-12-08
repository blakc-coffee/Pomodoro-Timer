# Data-Collection Methods for an Indian Quick-Commerce Cart-Comparison App (Blinkit, Instamart, Zepto, BB Now, Flipkart Minutes, Amazon Fresh/Now)

Research date: 2026-12-08. Method: web search only. In this session, page fetches to mcp.swiggy.com, smartprix.com and apify.com failed because those hosts are outside the network allowlist. Many findings therefore come from search-result snippets and should be re-checked against the primary page before anyone relies on them. Most scraping-related sources are vendors selling scraping services, which is a conflict of interest.

## 1. Official, partner and affiliate APIs, and data feeds

### Takeaway
As of late 2026, **Swiggy Instamart** is the only one of these quick-commerce platforms with an official, programmatic catalog-and-cart interface. It is an MCP server, and access is invite-only through the Builders Club. Amazon and Flipkart have affiliate product APIs, but I found no evidence that they cover Amazon Now/Fresh or Flipkart Minutes dark-store pricing. Blinkit, Zepto and BB Now have no public API. ONDC is a protocol for its own sellers and does not cover these platforms.

### Cited Findings
**Swiggy MCP / Builders Club**
- Swiggy runs separate MCP servers for Food, Instamart and Dineout. The servers are independent: they do not share carts, orders or sessions. Per the official docs, the Instamart endpoint is `mcp.swiggy.com/im` with 13 tools. A press release and a third-party article give `mcp.swiggy.com/instamart` instead, so the endpoint URL differs between sources. — [Swiggy MCP docs](https://mcp.swiggy.com/builders/docs/start/what-is-swiggy-mcp/); [Swiggy press release](https://www.swiggy.com/corporate/press-release/swiggy-now-lets-you-order-food-dineout-and-shop-on-instamart-directly-inside-chatgpt-and-claude/)
- Auth is OAuth 2.1 with PKCE, over Streamable HTTP transport. Swiggy says Instamart was the first quick-commerce platform globally to adopt MCP, with 40,000+ SKUs browsable and buyable through natural language. — [Swiggy MCP docs](https://mcp.swiggy.com/builders/docs/start/what-is-swiggy-mcp/); [Inc42](https://inc42.com/?p=546455)
- The Builders Club launched on 17 April 2026. Access is invite-led and application-based, open to developers, startups and enterprises, and covers APIs, MCP servers and transactional capabilities. Tool counts differ between sources: "18+ API tools" in coverage versus "35 tools" on the docs site. — [Swiggy press release](https://www.swiggy.com/corporate/press-release/swiggy-to-launch-builders-club-giving-developers-and-enterprises-access-to-its-ai-commerce-stack/); [YourStory, Apr 2026](https://yourstory.com/2026/04/swiggy-opens-ai-commerce-stack-to-external-developers-with-builders-club); [Builders Club blog](https://mcp.swiggy.com/builders/blog/2026-04-17-builders-club-launch/); [stellagent summary](https://stellagent.ai/insights/swiggy-builders-club-ai-commerce-stack)
- `search_products` takes an `addressId` and a query, so results are tied to a user's saved delivery address. Each product returns variations, each with its own `spinId` (the SKU-level identifier), and the cart holds variations. I could not confirm the price-field schema from snippets. — [Instamart reference](https://mcp.swiggy.com/builders/docs/reference/instamart/); [Order groceries recipe](https://mcp.swiggy.com/builders/docs/build/recipes/order-groceries/)
- Swiggy publishes a manifest at github.com/Swiggy/swiggy-mcp-server-manifest. A community PHP client also exists. — [GitHub manifest](https://github.com/Swiggy/swiggy-mcp-server-manifest); [Packagist swiggy-mcp](https://packagist.org/packages/jigar-dhulla/swiggy-mcp)
- An unofficial "blinkit-mcp" GitHub project exists. Its RESEARCH.md documents Blinkit internal endpoints such as `/visibility` and `/location/info`, and says catalog and cart calls need lat/lon. This is a community project, not an official Blinkit API. — [yniks/blinkit-mcp RESEARCH.md](https://github.com/yniks/blinkit-mcp/blob/main/RESEARCH.md)

**Amazon (Amazon Fresh / Now)**
- PA-API 5 is being replaced by the **Creators API**. Amazon's India locale page gives a PA-API deprecation date of 15 May 2026. A third-party guide gives 30 April 2026 as the migration cutoff. Calls to the old API return 403 AccessDeniedException. — [Amazon PA-API India locale](https://webservices.amazon.ca/paapi5/documentation/locale-reference/india.html); [Amazon deprecation notice](https://affiliate-program.amazon.com/creatorsapi/docs/en-us/paapiv5-deprecation); [dev.to](https://dev.to/th3nate/amazon-pa-api-v5-is-shutting-down-april-30-2026-here-is-what-changes-at-the-auth-layer-22ek)
- The Creators API uses a single global endpoint, `https://creatorsapi.amazon/catalog/v1/`. It requires an Associates account for the marketplace (affiliate-program.amazon.in), and access can be lost if the account loses Associates eligibility. — [dev.to](https://dev.to/th3nate/amazon-pa-api-v5-is-shutting-down-april-30-2026-here-is-what-changes-at-the-auth-layer-22ek); [techbloat](https://www.techbloat.com/amazon-product-api-creators-api-migration-and-scraping-boundaries.html)

**Flipkart (Minutes)**
- The Flipkart Affiliate API (product feeds, offers and reports by tracking ID) is still documented and maintained. Its changelog records the removal of `rawDownloadListings` from the Category Feed in favour of a Feed Download Listing API. I found nothing linking Flipkart Minutes inventory to these feeds. — [Flipkart Affiliate API overview](https://affiliate.flipkart.com/api-docs/af_overview.html); [Changelog](https://affiliate.flipkart.com/api-docs/af_changelog.html)
- Older (2018): Flipkart once paused its affiliate program "until further notice". — [Entrackr](https://entrackr.com/?p=20101)

**ONDC**
- ONDC search is asynchronous. A buyer app sends `search` to the gateway, the gateway broadcasts it to seller apps for that location, and results come back as `on_search` callbacks. ONDC publishes a reference buyer app. Its Inventory-Less Retail model matches catalogs by GTIN/EAN. — [devgenius blog](https://blog.devgenius.io/my-understanding-of-ondc-part-1-6db93ce83fec); [ONDC GitHub](https://github.com/ONDC-Official); [ONDC buyer NPs](https://ondc.org/pages/buyer-network-participants.html)
- A third-party hosted wrapper, Boni Trade API, fans out a search to ONDC sellers and returns normalised results. Access is by request, and pricing is unverified. — [dev.to](https://dev.to/animesh_gupta_705a19fc6f8/a-developers-guide-to-adding-b2b-ordering-to-your-app-with-the-boni-trade-api-ondc-eb2b-2fj5)

### Inferences
- Instamart via MCP is the most robust and lowest-legal-risk source for one platform. Because it is user-authorised OAuth with an `addressId`, it returns prices for that specific user's address and dark store, which suits a "compare my cart" model where each user connects their own account. Whether the Builders Club terms allow use in a competitor-comparison product is unknown and must be checked.
- The Amazon and Flipkart affiliate APIs could give general-marketplace prices and deep links that earn commission. They are unlikely to give pincode- or dark-store-level quick-commerce prices for Amazon Now or Flipkart Minutes. This is unverified.
- Blinkit, Zepto, Instamart and Flipkart Minutes do not list on ONDC as far as I found, so ONDC is useful only for comparing against ONDC sellers (for example Magicpin or Paytm buyer apps), not for the big quick-commerce apps.

### Gaps
- The Instamart MCP output schema (price, MRP, offer price, stock, ETA, fees) and the Builders Club terms (caching, comparison use, commercial use, rate limits) could not be fetched.
- I found no evidence of any official API or partner program for Blinkit/Zomato, Zepto or BB Now. Absence is not proof.
- Whether the Creators API returns Amazon Fresh/Now items, and whether it returns pincode-specific prices.
- Whether Flipkart affiliate feeds include Minutes SKUs.

## 2. Website scraping: location, sessions, anti-bot, headless browser vs internal JSON APIs

### Takeaway
Prices, catalog and stock are set per dark store, and the dark store is resolved from lat/lon or pincode. A scraper must therefore set location (cookies or headers) before every query. Blinkit sits behind Cloudflare (JS challenge, TLS/JA3 fingerprinting, 429 rate limits). Zepto sits behind AWS WAF and serves an empty page outside India. Most working approaches call the internal JSON endpoints directly once location is set, using Indian IPs and browser-grade TLS. Many hosted scrapers (Apify actors and APIs) already exist.

### Cited Findings
- Blinkit's stack as described by one write-up: Cloudflare CDN with IP-reputation scoring and rate limits, a JS challenge, and a React location gate that hides product data until a delivery location is set. Another source reports that Cloudflare blocks standard Python HTTP clients through TLS/JA3 fingerprinting and returns HTTP 429 before requests reach the app layer. — [hackernoon](https://hackernoon.com/mapping-indias-hidden-10-minute-grocery-warehouses); [dev.to Blinkit scraper](https://dev.to/burahan/blinkit-scraper-in-python-prices-and-stock-per-dark-store-1oei)
- Sources conflict on IP type. One says datacenter IPs (AWS, GCP, Azure) are automatically challenged and only residential or mobile IPs pass. Another found that Indian datacenter IPs worked. — same two sources as above.
- Blinkit location is set by the `gr_1_lat` and `gr_1_lon` cookies on page loads, and by `lat`/`lon` headers on the pagination/listing API. The layout feed takes GPS and app identity as custom headers and returns a JSON widget tree. Treat these names as dated and unverified. — [dev.to](https://dev.to/burahan/blinkit-scraper-in-python-prices-and-stock-per-dark-store-1oei); [bugrahansss/blinkit-scraper](https://github.com/bugrahansss/blinkit-scraper); [blinkit-mcp RESEARCH.md](https://github.com/yniks/blinkit-mcp/blob/main/RESEARCH.md)
- Blinkit's robots.txt reportedly allows category and product pages and disallows search pages. — [bugrahansss/blinkit-scraper](https://github.com/bugrahansss/blinkit-scraper)
- An open-source Blinkit scraper paginates category listings and extracts price, MRP and stock **per dark store**, plus FSSAI licence and shelf life from product pages. — [bugrahansss/blinkit-scraper](https://github.com/bugrahansss/blinkit-scraper); [harshgupta170704/Blinkit-PriceTracker](https://github.com/harshgupta170704/Blinkit-PriceTracker)
- A public directory of about 2,100 Blinkit store IDs is on GitHub (mindcase-co/quickcomm_stores), useful for pincode-to-store mapping. — [Apify mindcase/blinkit-scraper](https://apify.com/mindcase/blinkit-scraper.md)
- Zepto: an Apify actor takes a 6-digit pincode. It records Zepto's `storeId`, the store assigned after the WAF step, and says this is "not a proven dark-store switch". The actor notes that Zepto serves an empty AWS WAF page outside India. — [Apify noahadler/zepto-scraper](https://apify.com/noahadler/zepto-scraper.md)
- Other actors resolve a pincode or address through Blinkit's location data (`s-r/blinkit-scraper`) or Zepto's (`scrapix/zepto-product-screener`). One cross-platform actor defaults Zepto to Mumbai with no pincode input. — [Apify s-r](https://apify.com/s-r/blinkit-scraper.md); [Apify zangscraper](https://apify.com/zangscraper/blinkit-zepto-apify-actor)
- A vendor describes Blinkit, Zepto and Instamart as having "moderate" anti-bot defences: lighter than Amazon, but enough to break naive scrapers. — [Actowiz](https://www.actowizsolutions.com/scrape-blinkit-zepto-instamart-quick-commerce-2026.php) (vendor claim)
- Older Cloudflare cookie-reuse tools (`cf_clearance` plus a matching user-agent) exist but may not work against current setups. — [cloudflare-scrape](https://github.com/nico202/cloudflare-scrape)
- Prices can differ by **device/OS**. There are reports of Zepto showing higher prices on iPhone than on Android (grapes ₹65 vs ₹146; capsicum ₹21 vs ₹107). One secondary source says MediaNama tracking from Dec 2024 to Jan 2025 found iOS consistently higher. This is unverified, and no regulator has made a finding on device-based pricing. — [Republic, Jan 2025](https://www.republicworld.com/viral/bengaluru-resident-says-zepto-prices-differ-across-android-and-iphone-shares-screenshots); [afaqs](https://www.afaqs.com/news/brands/influencers-expose-price-bias-as-q-comm-platforms-levy-apple-tax-8630634)

### Inferences
- A server-side scraper needs a location grid: pincode, mapped to lat/lon, mapped to dark store. The unit of crawling is the dark store, not the city. With thousands of dark stores per platform, a full-catalog crawl per store is expensive. On-demand queries for the items in a user's cart are cheaper.
- Prices seen by a server-side scraper (web or Android client identity, no login, no membership) may not match what a specific user sees. Account, membership, device and new-user offers can all change the price. This argues for user-side capture, or at least showing "indicative" prices.
- Direct JSON calls are cheaper and faster than headless browsers, but break whenever endpoints or headers change. Headless browsers are more resilient to API changes but cost more and are more fingerprintable.

### Gaps
- No primary or recent evidence on anti-bot vendors for Instamart (web), BB Now, Flipkart Minutes or Amazon Now. Amazon and Flipkart are generally considered harder targets, but I did not verify this.
- Actual rate-limit thresholds.
- Whether Zepto, Instamart and Blinkit web prices differ from app prices.

## 3. Mobile-app API reverse engineering

### Takeaway
This is technically possible. Write-ups show SSL-pinning bypass on a Blinkit APK and Android-client spoofing for Zepto. It needs Frida-type tooling and possibly reverse-engineering request-signing functions. It carries the highest legal and ToS risk and breaks with every app update. It suits research, not a production consumer app.

### Cited Findings
- A tutorial demonstrates disabling SSL pinning in a Blinkit APK on an emulator. — [SSL Unpinning Made Easy](https://devang-solanki.github.io/blogs/SSL_Unpinning_Made_Easy)
- An InfoSec Write-up describes scraping dark-store locations from Blinkit, Zepto and Instamart. For Zepto, it spoofed an Android client with a Bearer token. — [infosecwriteups](https://infosecwriteups.com/how-i-scraped-most-dark-stores-in-india-blinkit-zepto-swiggy-instamart-ad939ff17af9)
- Generic guidance: Frida hooks certificate validation, and where APIs use integrity or signing controls, generating valid signatures may require reverse-engineering the signing function. — [coffeendata, Sep 2025](https://coffeendata.github.io/content/2025-09-07-defeating-api-integrity-controls.html); [httptoolkit](https://httptoolkit.com/blog/frida-certificate-pinning/)
- Digit.in published a decompilation of the Blinkit app covering Android permissions. Only the headline and intro were available to me. — [Digit](https://www.digit.in/features/general/blinkit-app-decompiled-what-android-lets-apps-see-and-what-the-code-cant-prove.html)

### Inferences
- Maintenance burden is high: pins, signatures and endpoints change on every app release. There is also account-ban and legal exposure, especially if real user tokens are used.

### Gaps
- No platform-specific detail on whether Zepto, Blinkit or Instamart use request signing, Play Integrity or app attestation.

## 4. On-device approaches (browser extension, Accessibility Service, WebView, OCR, share links)

### Takeaway
Several Indian comparison apps exist (QuickCompare, Rozmo, Grabby, Quick Compare iOS, Smartprix's tool), but I found no public description of how they read prices. On Android, Google Play's AccessibilityService policy allows non-accessibility apps to use the API only with prominent disclosure and a Play Console declaration. It forbids autonomous actions, and a 2026 update reinforces that. Android's Advanced Protection Mode may revoke the permission from non-accessibility tools. Screen-reading is therefore viable but risky.

### Cited Findings
- Existing players:
  - **QuickCompare** claims 10 lakh+ users, compares 22 quick-commerce apps, and sells an API and brand data.
  - **Rozmo** covers Zepto, Blinkit, Instamart, BigBasket, DMart, Milkbasket, Flipkart Minutes and Amazon "in real-time".
  - **Grabby** "compares checkout prices across all quick commerce apps".
  - **Quick Compare** (iOS) covers Instamart, Zepto, Blinkit, Minutes and BigBasket.
  - — [QuickCompare](https://quickcompare.ai/); [Rozmo](https://rozmo.in/); [Grabby](https://grabby.co.in/); [App Store](https://apps.apple.com/app/id6737258065)
- Smartprix launched a quick-commerce comparison tool covering Amazon Fresh, Flipkart Minutes, Zepto, Blinkit, BB Now and Instamart by pincode. — [Smartprix](https://www.smartprix.com/bytes/smartprixs-new-tool-finally-lets-you-price-compare-blinkit-zepto-and-instamart-before-you-order/)
- A QuickCompare case study says users value unit pricing (per litre, kg or piece), and that real-time fetching across apps takes a few seconds, so a loader screen was needed. — [Medium case study](https://medium.com/@howdyunnatidixit/quickcompare-changing-the-way-india-compares-grocery-prices-90219b1c01a9)
- Google Play policy:
  - Use of the Accessibility API that lets an app "autonomously initiate, plan, and execute actions or decisions is strictly prohibited". Only verified tools with `isAccessibilityTool="true"` are exempt.
  - Other apps must show prominent disclosure, get consent and complete a Play Console declaration.
  - Deceptive or undeclared use can lead to suspension or account termination.
  - A 2026 policy update reinforces the autonomous-action ban.
  - — [Google Play policy](https://support.google.com/googleplay/android-developer/answer/10964491); [Permissions policy](https://support.google.com/googleplay/android-developer/answer/9888170)
- Android 16 test builds show Advanced Protection Mode blocking or revoking AccessibilityService for apps that are not accessibility tools. This is a teardown, not confirmed shipping behaviour. — [Android Authority](https://www.androidauthority.com/android-advanced-protection-mode-accessibility-apk-teardown-3640742/)
- One developer reports having to remove AccessibilityService to get through Play review. — [dev.to](https://dev.to/lui61140/why-i-removed-accessibilityservice-from-my-android-app-and-finally-got-into-play-store-4i52)

### Inferences (not sourced; design options)
- **Passive screen-reading of the user's own cart** (an accessibility service that reads the screen only when the user opens a quick-commerce app, with no autonomous taps) appears compatible with Play policy if properly disclosed. Automating "add the same cart on Zepto" would likely breach the autonomous-action ban.
- **An in-app WebView with the user logged in** to each platform's mobile website captures the user's real prices, including membership and location. However, the platforms' websites may block embedded WebViews or require OTP login per platform. Storing users' session cookies is a security and DPDP liability.
- **A browser extension** works only on desktop, while Indian quick-commerce is mostly app-based, so its reach is low.
- **Screenshot or OCR of the cart**, using an LLM or vision model to extract items, quantities and prices, is the lowest-risk, user-initiated option. It is less real-time and has OCR error rates.
- **Share-sheet / cart-link parsing**: some apps let users share product links. Parsing a product ID from a link and then fetching the price requires one of the other methods.

### Gaps
- How QuickCompare, Rozmo and Grabby technically collect data is undisclosed.
- iOS has no accessibility-service equivalent for third-party screen reading. I did not research iOS alternatives (for example Share Extensions or Screen Time APIs).

## 5. Crowdsourced / user-submitted data

### Takeaway
I found no documented Indian quick-commerce crowdsourcing scheme. One page mentions "community-driven apps (e.g., Comparify)" aggregating feeds, but this is a single unverified mention.

### Cited Findings
- "Several community-driven apps (e.g., Comparify) aggregate price feeds from Blinkit, Zepto, Instamart, and BigBasket" — single unverified source. — [hashnode tag page](https://hashnode.com/tag/pricecomparisonapis)

### Inferences
- Each user's on-device capture (OCR, accessibility service or WebView) can feed a shared price database keyed by dark store or pincode. This creates network effects but has staleness problems, because quick-commerce prices change intraday, and data-quality problems.

### Gaps
- No evidence on accuracy or freshness of crowdsourced quick-commerce prices.

## 6. Third-party data providers and costs

### Takeaway
Ready-made quick-commerce data is cheap at the API/actor level (roughly ₹0.135–0.20 per call from QuickCommerceAPI, or about $1–2 per 1,000 items on Apify). Enterprise digital-shelf vendors (42Signals, DataWeave, Actowiz) do not publish pricing and sell to brands, not consumer apps.

### Cited Findings
- **QuickCommerceAPI** (quickcommerceapi.com; linked to QuickCompare): 1 API call = 1 credit, with no monthly fee. 100 free credits come with signup. Credits are GST-inclusive and valid 30–60 days. It covers 22 quick-commerce, marketplace and electronics platforms in India and the UAE. — [QuickCommerceAPI](https://quickcommerceapi.com/)

  | Pack | Credits | Price |
  |---|---|---|
  | Starter | 2,500 | ₹500 |
  | Growth | 10,000 | ₹1,800 |
  | Plus | 25,000 | ₹4,500 |
  | Pro | 50,000 | ₹7,500 |
  | Scale | 1,00,000 | ₹13,500 |

- QuickCommerceAPI also sells bulk datasets from ₹1 per SKU per snapshot and ₹4–10 per dark store, with daily plans. — [Datasets](https://quickcommerceapi.com/datasets)
- A directree.io listing shows a different Scale tier (2,00,000 credits for ₹24,000), but labels its pricing "AI-inferred". — [directree](https://www.directree.io/tool/quickcommerce-api)
- A separate Apify "QuickCommerce API" charges $0.99 per 1,000 search results and $1.99 per 1,000 items. — [Apify quickcommerceapi](https://apify.com/quickcommerceapi)
- Many Apify actors exist for Blinkit (mindcase, memo23 with multi-city stock and ETA, s-r with dark stores, solidcode, krazee_kaushik, scrapedo) and for Zepto (noahadler, scrapix). Anakin also sells a "Blinkit API". — [Apify memo23](https://apify.com/memo23/blinkit-scraper); [Apify scrapedo](https://apify.com/scrapedo/blinkit-scraper); [Anakin](https://anakin.io/catalog/blinkit)
- 42Signals and DataWeave publish no pricing ("contact sales"). DataWeave offers an enterprise/custom tier. — [G2 42Signals](https://www.g2.com/products/42signals-42signals/pricing); [G2 DataWeave](https://www.g2.com/products/dataweave/pricing); [42Signals vs DataWeave blog](https://www.42signals.com/blog/dataweave-vs-42signals-for-ecommerce-pricing/)
- Actowiz and RetailScrape market Blinkit/Zepto/Instamart scraping, dark-store reports and a price index. Their claims are self-reported (for example "18 Indian cities"). — [Actowiz](https://actowizsolutions.com/blinkit-zepto-instamart-price-intelligence-data-scraping.php); [RetailScrape](https://www.retailscrape.com/india-quick-commerce-price-index-2026.php)

### Inferences
- At about ₹0.14 per call, a comparison covering 5 platforms per cart refresh costs roughly ₹0.7 per user comparison. 1 lakh comparisons a month would cost about ₹70k. This is feasible for an MVP but creates dependence on a vendor that is itself a competitor (QuickCompare runs a consumer app). The vendor's own legal and ToS position carries over to you.

### Gaps
- Per-platform coverage and pincode granularity of QuickCommerceAPI, and its SLA and freshness.
- Enterprise vendor price ranges.

## 7. Product matching across apps

### Takeaway
Barcodes (EAN/GTIN) are rarely exposed consistently, so practitioners use a cascade:
1. Deterministic matching on identifiers and normalised brand + pack size.
2. Embedding retrieval (Sentence-BERT/Siamese models, vector DB).
3. An LLM or cross-encoder rerank, with a human in the loop.

Pack-size and variant normalisation is the main source of errors.

### Cited Findings
- A 2025 arXiv paper says barcodes are often missing or inconsistent and that names vary in structure and granularity. It proposes a retrieval-augmented, LLM multi-agent approach with human-inspectable facts. — [arXiv 2509.01182](https://arxiv.org/html/2509.01182v1)
- Delivery Hero moved from lexical matching to fine-tuned Siamese transformer embeddings, using retrieval and then rerank. It notes that general models struggle with grocery title conventions. — [ZenML LLMOps DB](https://www.zenml.io/llmops-database/semantic-product-matching-using-retrieval-rerank-architecture)
- A large Indian online retailer used embedding matching against competitor catalogs in Milvus, reducing matching time from days to hours (vendor case study). — [Zilliz](https://zilliz.com/customers/indian-online-retailer)
- Actowiz reports that pack-size variants caused mapping conflicts, fixed by variant grouping and normalisation, and claims 98% accuracy (vendor claim). — [dev.to Actowiz](https://dev.to/actowiz_solutions_cb8302a/achieved-98-product-match-accuracy-with-master-data-mapping-41c)
- Shopify finds that most clustering can be done deterministically, with LLMs needed only for a small share. — [Shopify Engineering](https://shopify.engineering/catalog-clustering)
- Fetch-style pipeline: deterministic SKU/UPC/barcode lookup first, then Sentence-BERT + FAISS for noisy or missing identifiers. — [kumudchauhan project](https://kumudchauhan.github.io/pages/project-semantic-search.html)
- ONDC's Inventory-Less Retail model matches catalogs by GTIN/EAN. — [ONDC GitHub](https://github.com/ONDC-Official)
- Fynd whitepaper "The Onion Problem" covers loose produce (fruit and vegetables), which has no identifiers. — [Fynd](https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/Fynd_one/whitepaper/The_Onion_Problem.pdf)

### Inferences
- A practical pipeline:
  1. Parse brand, product line, variant and quantity + unit (g/kg/ml/L/pcs, multipacks such as "2 x 500 ml").
  2. Block candidates by brand and normalised quantity.
  3. Score with text embeddings plus image embeddings (for example CLIP).
  4. Send ambiguous pairs to an LLM judge.
  5. Cache confirmed matches in a canonical SKU table.
- For fresh produce, compare per-kg price within a category rather than exact SKU.
- If pack sizes differ, show unit price rather than forcing a match.

### Gaps
- Whether Blinkit, Zepto or Instamart expose EAN/GTIN in their APIs. No source confirmed this.

## 8. Fees, surge, coupons and memberships in the comparison

### Takeaway
The total cart cost depends on fee structures that change often and by city, time and cart value:
- **Blinkit** charges delivery, handling, surge and small-cart fees, though it has waived delivery in some markets.
- **Zepto** removed handling, surge and rain fees in November 2025, with free delivery above ₹99.
- **Instamart** reportedly followed Zepto.

Regulators (CCPA) have penalised hidden checkout charges, so a comparison must use checkout totals, not listing prices.

### Cited Findings
- Blinkit charges a ₹20 small-cart fee under ₹99 plus delivery, handling and surge. In January 2026 it cut delivery charges in some Gurgaon, Bengaluru and Mumbai micro-markets. — [Inc42](https://inc42.com/features/indias-convenience-economy-is-getting-expensive/); [Outlook Business, Jan 2026](https://www.outlookbusiness.com/start-up/e-commerce/blinkit-drops-delivery-charges-in-select-markets-as-q-commerce-race-heats-up)
- Zepto (November 2025): free-delivery threshold cut from ₹199 to ₹99, ₹30 delivery below ₹99, and handling, surge and rain fees removed. Earlier, Zepto charged a handling fee under ₹175. — [BestMediaInfo](https://bestmediainfo.com/mediainfo/mediainfo-digital/zepto-drops-all-fees-offers-free-delivery-above-rs-99-10618714)
- Instamart reportedly matched Zepto's changes. Its 2025 structure was a ₹99 MOV with roughly a ₹15 small-cart fee. — [Outlook Business](https://www.outlookbusiness.com/corporate/blinkit-drops-delivery-charges-in-select-markets-as-q-commerce-race-heats-up); [india.com](https://www.india.com/business/bad-news-for-zomato-blinkit-swiggy-instamart-zepto-customers-now-pay-service-fees-for-orders-do-not-meet-mov-7917273/)
- Users reportedly pay about ₹50 extra per order in fees. — [Angel One](https://www.angelone.in/news/market-updates/india-s-quick-commerce-users-are-paying-50-extra-per-order-can-this-model-scale-profitably)
- PhonePe's Pincode began charging a handling fee. — [Inc42](https://inc42.com/buzz/exclusive-phonepes-pincode-begins-charging-handling-fee)
- The CCPA fined Zepto ₹7 lakh for dark patterns: it showed a lower price and then added undisclosed mandatory charges (handling fees, add-ons) at checkout. Business Standard (Aug 2026) reports CCPA fines on IndiGo, Zepto and BookMyShow. In June 2025, the CCPA asked platforms to self-audit for dark patterns. — [Inc42](https://inc42.com/buzz/ccpa-slaps-inr-7-lakh-penalty-on-zepto-over-dark-patterns/); [Business Standard, Aug 2026](https://www.business-standard.com/industry/news/ccpa-fines-indigo-zepto-bookmyshow-dark-patterns-quick-commerce-penalty-126080600580_1.html)
- Blinkit surge charges drew user backlash (Feb 2025). — [Business Today](https://www.businesstoday.in/amp/latest/trends/story/kitna-niche-jayenge-user-slams-blinkit-for-surge-charge-fee-pay-for-the-convenience-say-netizens-463962-2025-02-09)

### Inferences
- Fees can only be reliably obtained at cart or checkout level. This needs either the user's own session (MCP, WebView or screen-reading of the checkout screen) or a fee-rules table maintained per platform, city and time, which goes stale quickly.
- Memberships (Swiggy One, Zepto Pass, Blinkit offers) and bank or coupon offers are user-specific. The comparison should let the user declare their memberships, apply known benefits, and label results "estimated" unless captured from the user's own checkout.

### Gaps
- Current (late 2026) membership benefits and prices for Zepto Pass, Swiggy One and Blinkit, and current fee tables per platform. Not researched in depth; verify in the apps.
- Fee structures for BB Now, Flipkart Minutes and Amazon Now.

## Cross-cutting: legal / ToS

### Cited Findings
- India has no scraping-specific statute. IT Act s.43 gives civil liability for unauthorised access, and s.66 makes it criminal only where the act is dishonest or fraudulent. Sections 43 and 66 have not been definitively applied to public-page scraping. Volume that degrades a site may engage s.43. Copyright Act and DPDP Act may also apply. — [law.asia](https://law.asia/india-data-scraping-regulation/); [iPleaders](https://blog.ipleaders.in/data-scraping-legality/)
- The government told the Rajya Sabha (Feb 2025) that s.43 provides a penalty for unauthorised access. — [Rajya Sabha PQ 267](https://rsdebate.nic.in/bitstream/123456789/758404/1/PQ_267_07022025_U558_p280_p280.pdf)

### Gaps
- No Indian case law found on quick-commerce platforms suing price scrapers. The platforms' ToS texts on automated access were not retrieved.
