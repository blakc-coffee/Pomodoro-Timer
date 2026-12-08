# Legal, Terms-of-Service and Platform-Policy Risks of a Quick-Commerce Price-Comparison App (India, as of Dec 2026)

> Informational only, not legal advice. Research method note: this session's network blocked direct fetches of most primary sites (blinkit.com, zeptonow.com, swiggy.com, medianama.com, ikigailaw.com, smartprix.com, themorningcontext.com). Findings below come from search-result snippets of those pages and of secondary sources. Platform ToS wording in particular should be re-verified against the live pages before relying on it.

## 1. What do the platforms' terms of use say about scraping, automated access and third-party apps?

### Takeaway
I could not retrieve full ToS text for any platform. Snippets show Zepto's terms ban reverse engineering, copying and commercial exploitation of platform information or software, and Swiggy's terms ban software that interferes with the platform. Swiggy's terms also reportedly say Swiggy *may* allow access through AI assistants or automated agents, which implies such access needs Swiggy's permission. Blinkit's actual clause wording was not found. Assume every platform prohibits unauthorised automated access and commercial reuse.

### Cited Findings
- Zepto's Terms of Use (zeptonow.com) bar users from reverse engineering, modifying, copying, or selling any information or software obtained from the Platform. The snippet did not show explicit "robot/spider/data-mining" wording. — [Zepto Terms of Use (via search snippet)](https://www.zeptonow.com/terms-of-service)
- Swiggy's Terms & Conditions bar using any device, software or routine that interferes with the Platform's proper working. They also reportedly state that Swiggy may permit access via AI assistants or automated agents, including third-party ones, which signals that automated access is at Swiggy's discretion. — [Swiggy Terms & Conditions (via search snippet)](https://www.swiggy.com/terms-and-conditions)
- A "Swiggy Minis" terms page bans automated access, including "deep-link" and "robot" tools. It could not be confirmed as an official Swiggy document. — [swiggyminis.framer.website](https://swiggyminis.framer.website/terms-of-use)
- Search for Blinkit's "robot, spider" clause returned only third-party scraper vendors (Apify actors, Actowiz, ScrapeHero), not the Blinkit terms. Those vendors tell users to check Blinkit's ToS themselves. — [Apify Blinkit scraper](https://apify.com/krazee_kaushik/blinkit-product-results-scraper); [Actowiz](https://www.actowizsolutions.com/blinkit-web-scraping-api.php)
- A HackerNoon author publicly describes reverse-engineering Blinkit, Zepto and Swiggy APIs to map dark stores. This shows the practice exists; it does not show it is permitted. — [HackerNoon](https://hackernoon.com/mapping-indias-hidden-10-minute-grocery-warehouses)
- Several commercial scraping services openly sell Blinkit, Zepto and Instamart price data (Actowiz, Apify actors). — [Actowiz price comparison](https://www.actowizsolutions.com/price-comparison-same-skus-blinkit-zepto-instamart.php)

### Inferences
- Indian marketplace ToS are typically clickwrap and accepted at login or signup. Any approach that runs on a logged-in account (private APIs under user tokens, on-device reading) is most clearly bound by these terms. Anonymous, logged-out web access has the weakest contractual hook, which is the Meta v. Bright Data logic (see Section 3).
- Swiggy's apparent "we may permit automated agents" language suggests a partnership or permission route may exist, at least for Swiggy.
- Terms for BigBasket, Flipkart Minutes (Flipkart ToU) and Amazon Now (Amazon.in Conditions of Use) were not researched. Amazon's Conditions of Use are widely known to exclude "data mining, robots, or similar data gathering" from its licence, but I did not verify the current Amazon.in text here.

### Gaps
- The verbatim scraping, automation and reverse-engineering clauses of Blinkit, Zepto, Swiggy Instamart, BigBasket, Flipkart and Amazon.in, plus each platform's robots.txt, could not be retrieved because of network blocks. These should be fetched and quoted directly.

## 2. Indian law: IT Act ss. 43/66, Copyright (databases), DPDP Act 2023 and 2025 Rules, clickwrap contracts

### Takeaway
India has no scraping-specific statute. Section 43 of the IT Act (civil compensation for access to or download of data from a computer resource "without permission of the owner") is the main hook. Section 66 makes the same acts criminal only when done "dishonestly or fraudulently". Whether s.43 reaches public pages is unsettled, though MeitY has publicly suggested it does. Database copyright is thin after *Eastern Book Co. v. Modak*: raw prices are facts, but wholesale copying of a compiled catalogue still drew an injunction in the OLX case. The DPDP Act squarely applies once the app touches users' credentials, order history or addresses, and its Rules phase in through about May 2027.

### Cited Findings
- **No dedicated statute:** India has no statute specifically on web scraping. Scraping is "not categorically prohibited", but public accessibility does not create a blanket permission either. — [LawRato](https://lawrato.com/indian-kanoon/civil-law/is-web-scraping-legal-in-india-what-a-business-can-and-cannot-collect-3192); [Sudhir Rao, "Website Scraping Notice in India" (Aug 2026)](https://sudhirrao.com/insights/website-scraping-notice-india)
- **Section 43 / 66:** Commentary agrees s.43 covers accessing a computer resource, or downloading or copying data from it, without the owner's permission. Section 66 makes it an offence only where done dishonestly or fraudulently, which requires proof of intent. — [LawRato](https://lawrato.com/indian-kanoon/civil-law/is-web-scraping-legal-in-india-what-a-business-can-and-cannot-collect-3192); [Privasapien](https://privasapien.com/blog/web-scraping-for-ai-training-data-legal-constraints-under-indias-dpdp-act-and-it-act)
- **Scope is contested:** Commentators disagree on whether s.43 reaches public pages. One says Indian courts have never examined these IT Act provisions in a scraping context. An advocate has argued that scraping public data without circumventing access controls is not "unauthorised access". — [SpicyIP (2013)](https://spicyip.com/2013/10/data-extraction-intersection-of-copyright-and-information-technology-laws-in-india.html); [blessingarena.com commentary](https://blessingarena.com/what-counts-as-unauthorised-access-in-web-scraping/)
- **MeitY's position:** In early 2025, MeitY reportedly stated that web scraping to train AI models is penalised under s.43. Experts disputed that this fits. — [Medianama, Feb 2025 (via search snippet)](https://www.medianama.com/2025/02/223-experts-concerned-about-meitys-stance-on-web-scraping-to-train-ai-models/)
- **Typical scraping notice in India:** A notice usually combines (i) unauthorised access under the IT Act, (ii) breach of website terms and (iii) loss of business or data. Risk factors include an explicit clickwrap ban on automated access and republishing substantial portions beyond factual comparison. — [Sudhir Rao](https://sudhirrao.com/insights/website-scraping-notice-india)
- **Copyright in databases, Burlington (Delhi HC, 1995):** The court treated a customer database as a literary work on a "sweat of the brow" effort rationale. — [Indian Kanoon / casemine summaries](https://www.casemine.com/judgement/in/56090a4fe4b0149711171e27); [LKS, "Is there a database right protection in India"](https://www.lkslaw.com/insights/articles/is-there-a-database-right-protection-in-india)
- **Eastern Book Co. v. D.B. Modak (SC, 2008):** Compilation copyright requires skill and judgment beyond mere labour. Burlington's effort-based reasoning is regarded as distinguished or superseded. India has no sui generis database right. — [Intepat](https://www.intepat.com/blog/originality-copyright-law); [LKS](https://www.lkslaw.com/insights/articles/is-there-a-database-right-protection-in-india); [Indian Kanoon](https://future.indiankanoon.org/doc/977497)
- **DPDP Rules 2025:** Notified in mid-November 2025. Sources give either 13 or 14 November 2025 for the gazette date. Rules 1, 2 and 17–21 took effect immediately. Consent-manager provisions (Rule 4) were due about 12 months later, around 13–14 Nov 2026. The remaining obligations (Rules 3, 5–16, 22, 23), covering notice, security safeguards, breach reporting and so on, apply after 18 months, around May 2027. — [PIB document](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf); [YourStory](https://yourstory.com/2025/11/digital-personal-data-protection-dpdp-rules-2025-rollout-over-18-months); [SCC Online blog, Dec 2025](https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/); [Delhi govt annexure](https://it.delhi.gov.in/sites/default/files/IT/generic_multiple_files/annexure-i.pdf)
- A consent manager is a registered entity giving data principals a single, interoperable platform to give, manage, review or withdraw consent. — [Legal500](https://www.legal500.com/intelligence/india/privacy/a-closer-look-at-the-dpdp-rules-2025)

### Inferences
- **Prices and product metadata:** Individual prices and availability are facts and are unlikely to be copyrightable under the *Modak* standard. Copying images, descriptions or a substantial catalogue "compilation" increases copyright and passing-off exposure (compare OLX in Section 3).
- **IT Act exposure rises with circumvention:** The risk ladder runs public logged-out pages (contested) → rotating IPs, spoofed headers or bypassing bot defences (weaker defence) → private APIs with extracted keys or tokens (looks like access "without permission") → anything involving other people's accounts (strongest s.43/66 case, plus DPDP).
- **DPDP:** If the app reads a user's own logged-in account (order history, addresses, session tokens), the app operator becomes a Data Fiduciary for that data. That requires notice, purpose-limited consent, security safeguards, breach reporting and erasure. Collecting and storing third-party platform passwords greatly enlarges breach liability. The DPDP Act's penalty schedule reaches ₹250 crore for security-safeguard failures; this is from general knowledge and was not verified in this session.
- **Clickwrap:** Indian courts generally treat electronic contracts as valid under s.10A of the IT Act and the Indian Contract Act, so ToS breach claims against a logged-in user or developer are credible (general knowledge, unverified here). Liability for an app that induces users to breach ToS (tortious interference or inducement) is a further theory, compare Meta v. Bright Data and Ryanair (Section 3).

### Gaps
- No Indian judgment squarely deciding whether scraping public pages violates s.43 was found.
- I did not verify whether Rule 4 (consent managers) actually came into force in Nov 2026, or any later amendments.
- I could not verify the exact DPDP penalty figures or s.10A IT Act case law in this session.
- The ANI v. OpenAI (Delhi HC, CS(COMM) 1028/2024) scraping and copyright case was still pending in the sources found. — [WTR](https://www.worldtrademarkreview.com/article/openai-faces-data-scraping-allegations-in-indias-first-ever-generative-ai-copyright-infringement-suit)

## 3. Case law and precedents (Indian and international)

### Takeaway
The leading Indian precedent is OLX v. Padawan (Delhi HC, 2016), an interim injunction against wholesale copying of listings, grounded in copyright, trademark and passing-off rather than s.43. In the US, hiQ (2022) and Meta v. Bright Data (2024) show that scraping *public, logged-out* data is unlikely to be "hacking" and may fall outside ToS. But hiQ ultimately lost on breach of contract and fake accounts, and Ryanair v. Booking.com shows platforms will litigate against intermediaries. Indian courts often cite US and UK authority as persuasive, but they have tended to favour platforms in IP-styled claims.

### Cited Findings
- **OLX v. Padawan (Delhi HC, April 2016, Valmiki Mehta J.):** Interim order restraining UK-based Padawan / TheGoodDeal.in from "lifting" OLX listings. OLX argued Padawan copied "nearly the entire database and compilation of listings". The court also restrained use of OLX marks and directed ISPs to enforce the order. — [DNA India](https://www.dnaindia.com/business/report-hc-restrains-uk-portal-padawan-from-lifting-olx-contents-material-2201294); [Millennium Post](https://www.millenniumpost.in/delhi-hc-restrains-uk-portal-from-copying-olx-content-136740)
- A later summary ("OLX B.V. v. Padawan Tech") reports a permanent restraint grounded in copyright in website content and trademark passing-off. I could not confirm whether it is the same proceeding. — [bgrow.com](https://www.bgrow.com/post/olx-b-v-v-padawan-tech-pvt-ltd)
- **hiQ v. LinkedIn (US, 2019–2022):** The Ninth Circuit held that scraping publicly available data likely does not violate the CFAA. But the district court later held that hiQ breached LinkedIn's User Agreement through automated scraping and through fake accounts and crowdsourced "turkers". The case ended in Dec 2022 with a stipulated injunction barring hiQ from scraping. — [LinkedIn newsroom](https://news.linkedin.com/2022/november/court-order-affirms-linkedin-s-legal-positions-against-hiq-in-da); [Morgan Lewis](https://www.morganlewis.com/ja/blogs/sourcingatmorganlewis/2022/12/linkedin-v-hiq-landmark-data-scraping-suit-provides-guidance-to-data-scrapers-and-web-operators); [ZwillGen](https://www.zwillgen.com/alternative-data/hiq-v-linkedin-wrapped-up-web-scraping-lessons-lea)
- **Meta v. Bright Data (N.D. Cal., Jan 23, 2024, Chen J.):** Summary judgment for Bright Data on breach of contract. Meta's terms bound only logged-in users and did not bar logged-off scraping of public data. Meta dropped the case in Feb 2024 and waived appeal. — [TechCrunch](https://techcrunch.com/2024/01/24/court-rules-in-favor-of-a-web-scraper-bright-data-which-meta-had-used-and-then-sued); [TechCrunch, dismissal](https://techcrunch.com/2024/02/26/meta-drops-lawsuit-against-web-scraping-firm-bright-data-that-sold-millions-of-instagram-records/); [Farella Braun](https://www.fbm.com/technology/publications/major-decision-affects-law-of-scraping-and-online-data-collection-meta-platforms-v-bright-data/)
- **Ryanair v. Booking.com (D. Del., No. 20-1191):** In July 2024 a jury found that Booking.com violated the CFAA by inducing Etraveli to access Ryanair's site "without authorization", awarding $5,000 (the statutory loss threshold). The verdict was later set aside on JMOL, reportedly in January 2025 (date unverified), because of a confusing loss instruction. — [Bloomberg Law](https://news.bloomberglaw.com/litigation/ryanair-wins-jury-verdict-in-scraping-case-against-booking-com); [Eric Goldman blog](https://blog.ericgoldman.org/archives/2024/08/ryanair-v-booking-cfaa-trial-ends-with-strangest-possible-outcome-guest-blog-post.htm); [Harvard tagteam, "Court Overturns a Bad Jury Verdict"](https://tagteam.harvard.edu/hub_feeds/3626/feed_items/13252325)

### Inferences
- An Indian court would likely be receptive to a platform's claim against a comparison app that (a) copies images or descriptions or presents itself confusingly with platform marks (OLX-style IP claims), (b) uses logged-in accounts in breach of clickwrap terms (hiQ contract reasoning), or (c) induces users or vendors to breach terms (Ryanair / Bright Data tortious-interference theory).
- The pro-scraper US holdings depend on the CFAA's specific "authorization" language. Indian s.43's "without permission of the owner" wording is arguably broader, so hiQ-style comfort should not be assumed in India.
- The Ryanair saga shows that comparison intermediaries (OTAs) are actual litigation targets, which maps directly onto a price-comparison app.
- CJEU *Ryanair v. PR Aviation* (2015), holding that contractual terms can restrict reuse of databases not protected by the EU database right, is relevant by analogy to India, which also has no sui generis right. I did not verify it in this session.

### Gaps
- No Indian scraping judgment dealing with price data or comparison apps was found.
- I could not verify the exact date and appellate status of the Ryanair JMOL decision, or the CJEU PR Aviation details.

## 4. Precedents of comparison/aggregator apps in India and platform responses

### Takeaway
Several quick-commerce comparison products exist and operate publicly as of 2025–26: Smartprix's tool, Quick Compare (iOS), Dealulu and Savvio. Commercial data vendors also openly sell Blinkit, Zepto and Instamart price feeds. I found no public report of a cease-and-desist, lawsuit or app-store takedown by a quick-commerce platform against a comparison app. Absence of reports is not evidence of tolerance: platforms can quietly block IPs or rotate APIs.

### Cited Findings
- Smartprix launched a real-time quick-commerce price comparison tool covering Amazon Fresh, Flipkart Minutes, Zepto, Blinkit, BB Now and Swiggy Instamart by pincode. It emphasises final price including fees. — [Smartprix Bytes](https://www.smartprix.com/bytes/smartprixs-new-tool-finally-lets-you-price-compare-blinkit-zepto-and-instamart-before-you-order/); [Smartprix grocery](https://www.smartprix.com/grocery)
- Quick Compare (iOS) compares prices, delivery times and availability across Instamart, Zepto, Blinkit, Flipkart Minutes and BigBasket. — [App Store](https://apps.apple.com/app/id6737258065); [Product Hunt](https://www.producthunt.com/products/quick-compare)
- A DesiDime user reported price mismatches between Quick Compare and the stores' own apps, an accuracy and consumer-trust risk. — [DesiDime](https://www.desidime.com/discussions/quick-compare-app-compare-grocery-prices-from-various-quick-commerce-apps-in-real-time)
- Other apps: Dealulu (Product Hunt) and Savvio. — [Product Hunt Dealulu](https://www.producthunt.com/p/dealulu/dealulu); [Cashify roundup](https://www.cashify.in/find-the-best-shopping-deals-with-these-apps-compare-grocery-prices-and-more); [Gadgets To Use](https://gadgetstouse.com/blog/2025/05/13/compare-prices-for-zepto-blinkit-instamart-jio-mart/)
- The Morning Context published "Why quick-commerce price comparison apps won't take off". Only the headline is known; the article was not accessible to me. — [The Morning Context](https://www.themorningcontext.com/yesterday/why-quick-commerce-price-comparison-apps-wont-take-off)
- A search for cease-and-desist or blocking of quick-commerce comparison apps returned nothing specific. Guides on responding to Indian scraping notices exist, which suggests such notices are common in general. — [Sudhir Rao](https://sudhirrao.com/insights/website-scraping-notice-india)

### Inferences
- Comparison apps survive mainly in a grey zone of platform tolerance. Their survival so far is not legal validation.
- Pricing on quick-commerce platforms is hyper-local (dark-store or pincode level), so data accuracy is itself a legal and consumer-protection exposure (misleading price claims).

### Gaps
- No verified instance of Blinkit, Zepto or Swiggy suing or sending notices to a comparison app. Travel and food aggregator precedents in India (e.g., OTA vs. airline disputes) were not researched due to the tool budget.
- Whether any of the listed apps have data partnerships or affiliate deals with the platforms is unknown.

## 5. Google Play / Apple App Store policies (accessibility services, screen scraping, automating other apps, impersonation)

### Takeaway
On Google Play, using the AccessibilityService API to read or drive Blinkit or Zepto screens is high-risk. The `isAccessibilityTool` flag is reserved for disability tools, and "automation tools" are explicitly not accessibility tools. A 2025–26 policy update says any use that lets an app autonomously initiate, plan and execute actions is prohibited. Non-accessibility uses need prominent disclosure and consent. Apple prohibits impersonating other apps or services (Guideline 4.1), and Guideline 5.2.2 (not retrieved here) requires authorization to use third-party services.

### Cited Findings
- Only apps designed to help people with disabilities may declare `isAccessibilityTool`. Automation tools, assistants, monitoring apps and similar are listed as not accessibility tools. Those must meet the User Data policy's prominent-disclosure and consent requirements. — [Google Play Console Help, Accessibility API policy](https://support.google.com/googleplay/android-developer/answer/10964491?hl=en)
- Apps using the Accessibility API for automation must ensure all actions on a user's behalf are for a narrow, clearly understood purpose. — [Google Play policy](https://support.google.com/googleplay/android-developer/answer/10964491)
- Google is updating the policy to "clarify and reinforce" that any use of the API enabling an app to autonomously initiate, plan and execute actions is prohibited. I could not confirm the effective date. — [Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/16585319); [XDA](https://www.xda-developers.com/google-trying-limit-apps-accessibility-service/); [Malwarebytes](https://www.malwarebytes.com/?p=389274)
- Apple App Review rejects copycat apps and closes accounts that attempt to impersonate a service. Impersonating other apps or services violates the Developer Code of Conduct. — [Apple App Review Help, 4.1](https://developer.apple.com/help/app-review/guideline-reference/4-1-prevent-copycat-rejection)
- Apple's guidelines make developers responsible for everything in the app, including third-party SDKs and services. — [App Review Guidelines (UK PDF, Nov 2025)](https://developer.apple.com/support/downloads/terms/app-review-guidelines/App-Review-Guidelines-English-UK.pdf)

### Inferences
- iOS sandboxing prevents reading other apps' screens. On iOS the realistic routes are server-side data, user-shared screenshots or share-sheet input, or official APIs.
- Using platform logos or names in a way that suggests affiliation risks rejection under Apple 4.1 and Google Play impersonation or IP policy, and invites trademark complaints from the platforms.
- An Android design that only *reads* a screen the user has opened, discloses prominently and takes no autonomous actions sits on firmer ground than auto-adding to carts. It still fails the accessibility-tool test, still needs disclosure and consent, and is reviewed strictly.

### Gaps
- Exact current text of Apple Guideline 5.2.2 (third-party sites and services, "must have authorization") and Google Play's impersonation / IP and "Device and Network Abuse" sections was not retrieved.
- The effective date of the 2025–26 Google accessibility update is unconfirmed.

## 6. CCI and consumer-regulator angles: price transparency in quick commerce

### Takeaway
Regulators are scrutinising quick-commerce pricing, which creates a pro-transparency policy backdrop. The AICPDF filed an antitrust complaint with the CCI alleging predatory pricing (Oct 2024), and the CCI sought more evidence. The CCPA issued Legal Metrology notices and, in Aug 2026, imposed dark-pattern penalties including on Zepto. I found no regulation that gives comparison apps a right to platform data.

### Cited Findings
- AICPDF (distributors' body) wrote to the CCI on 18 Oct 2024 alleging that Blinkit, Zepto and Instamart price below cost. Its filing compared prices for 25 products; for example, a Nescafé jar was ₹514 on Zepto, ₹577 on Instamart and ₹625 on Blinkit against about ₹622 retailer cost. — [Business Standard](https://www.business-standard.com/industry/news/retail-distributors-allege-predatory-pricing-by-blinkit-swiggy-zepto-124102200522_1.html); [Inc42](https://inc42.com/?p=503708)
- The CCI asked AICPDF for market-share data and evidence of tie-in agreements; a decision on investigation was pending in the coverage found. The CCI also notified cost-determination rules for assessing predatory pricing. — [Business Standard, Apr 2025](https://business-standard.com/industry/news/cci-seeks-evidence-in-complaint-against-quick-commerce-companies-125040700975_1.html); [Inc42](https://inc42.com/?p=526841)
- An information regarding quick commerce has also been filed before the CCI against Bundl Technologies (Swiggy). This appears in a Parliament answer. — [Lok Sabha / Sansad e-library](https://eparlib.sansad.in/bitstream/123456789/3013114/1/AU2669_CO8MK1.pdf)
- The CCPA sent notices to 11 e-commerce and quick-commerce companies, including Blinkit and Zepto, for Legal Metrology non-compliance. — [Inc42](https://inc42.com/buzz/ccpa-sends-notices-to-11-ecommerce-quick-commerce-companies/); [Outlook Business](https://www.outlookbusiness.com/news/govt-sends-notices-to-quick-commerce-firms-for-non-compliance-with-legal-metrology-act)
- In Aug 2026 the CCPA penalised nine platforms, including Zepto (reported ₹7 lakh), IndiGo and BookMyShow, for dark patterns. In Zepto's case this included showing lower prices first and then adding handling charges and membership fees. — [Business Standard, Aug 2026](https://www.business-standard.com/industry/news/ccpa-fines-indigo-zepto-bookmyshow-dark-patterns-quick-commerce-penalty-126080600580_1.html); [Free Press Journal](https://www.freepressjournal.in/amp/business/ccpa-penalises-zepto-indigo-physics-wallah-and-6-other-platforms-over-dark-patterns)

### Inferences
- The dark-pattern rulings (drip pricing and hidden fees) validate the consumer value of "true final price" comparison. They are also a framing argument in any dispute with a platform: the app serves consumer-protection goals.
- A platform cutting off a comparison app is unlikely to raise a CCI issue unless the platform is dominant in a relevant market. The CCI has not found dominance among quick-commerce players, so a "refusal to deal" claim by a comparison app would be weak.
- The comparison app itself must comply with consumer-protection law (the 2023 dark-pattern guidelines and E-Commerce Rules), for example by labelling affiliate or sponsored placements and not showing misleading "cheapest" claims based on stale data.

### Gaps
- I did not determine whether the CCI ordered a formal investigation (s.26(1)) into quick commerce by Dec 2026.
- I found no government initiative mandating price-data APIs or interoperability for quick commerce.

## 7. Risk matrix by data-collection approach and practical mitigation

### Takeaway
The safest routes are licensed or partner data, affiliate programmes and user-contributed data. Logged-out public-page collection at polite rates is grey but defensible. Private-API calls with extracted keys and reverse-engineered apps are high-risk. Holding users' credentials or automating their accounts is the highest-risk route because it stacks ToS, IT Act, DPDP and app-store exposure.

### Cited Findings (supporting points for the matrix)
- Logged-off scraping fell outside Meta's ToS. — [TechCrunch](https://techcrunch.com/2024/01/24/court-rules-in-favor-of-a-web-scraper-bright-data-which-meta-had-used-and-then-sued)
- Fake accounts and logged-in scraping cost hiQ on contract. — [Morgan Lewis](https://www.morganlewis.com/ja/blogs/sourcingatmorganlewis/2022/12/linkedin-v-hiq-landmark-data-scraping-suit-provides-guidance-to-data-scrapers-and-web-operators)
- Indian notices combine IT Act, ToS and business-loss claims. Clickwrap bans and substantial republication are the aggravating factors. — [Sudhir Rao](https://sudhirrao.com/insights/website-scraping-notice-india)
- Guides recommend respecting robots.txt, throttling requests and using data for insights rather than redistribution (unofficial source). — [Wattpad guide (low-quality source)](https://www.wattpad.com/1533344362-web-scraping-blinkit-reviews-data-unlocking)
- The Zepto ToS ban on reverse engineering and copying. — [Zepto ToU](https://www.zeptonow.com/terms-of-service)
- The Google Play accessibility restrictions. — [Google Play policy](https://support.google.com/googleplay/android-developer/answer/10964491?hl=en)
- The DPDP obligations timeline. — [YourStory](https://yourstory.com/2025/11/digital-personal-data-protection-dpdp-rules-2025-rollout-over-18-months)

### Inferences (synthesised matrix; judgement, not settled law)
| Approach | Rating | Main exposures |
|---|---|---|
| Licensed third-party data / official partnership or affiliate API | **Legal / lowest risk** | Vendor's own data provenance. If the vendor scrapes, risk is partly inherited (Ryanair-style inducement theory). Check vendor warranties and indemnities. |
| Crowdsourcing (users submit prices, receipts or screenshots of their own carts) | **Low–moderate** | DPDP for any personal data in receipts (strip names and addresses). Accuracy and misleading-claims risk under the CCPA. Copyright is minimal for facts. |
| Scraping public, logged-out web pages (prices only, low rate, robots.txt honoured, no images or descriptions copied) | **Grey / moderate** | s.43 "without permission" is contested and MeitY reads it broadly. Browsewrap ToS is weaker against non-users. Blocking, IP bans and notices are likely. Exposure rises with evasion (proxies, captcha bypass) and with copying images, descriptions or logos (OLX). |
| Calling private / undocumented mobile APIs (extracted keys, spoofed app headers) | **High** | Looks like access "without permission" (s.43). With deception it can approach s.66 "dishonestly". Breaches the anti-reverse-engineering ToS. Platforms can rotate keys. |
| Reverse engineering the platform apps (decompiling to find endpoints or signing logic) | **High / likely prohibited by contract** | Express ToS bans (Zepto). Possible copyright in software. Anti-circumvention (Copyright Act s.65A) if technological protection measures are bypassed (general knowledge, unverified here). |
| On-device reading of a logged-in user's own account (accessibility service, embedded WebView with the user's login, stored session tokens) | **High** | The user is bound by clickwrap, so the app induces breach. Google Play accessibility policy bars non-disability automation and requires disclosure. Not feasible on iOS. The operator becomes a DPDP Data Fiduciary for credentials and order history; storing passwords or tokens is the worst case. Possible s.43 claims if done at scale. |
| Automating actions (auto-cart, auto-checkout) in the user's account | **Prohibited in practice** | Google's 2025–26 ban on autonomous accessibility actions. Platform ToS bans on interference. Apple sandbox. |

Practical mitigations (inferred best practice):
- Prefer partnerships or affiliate programmes, or a licensed vendor with indemnity. Approach Swiggy first, given its ToS language about permitting automated agents.
- If collecting public data, limit it to price, pack size, availability and fees. Do not copy images, descriptions or logos, and use names nominatively. Honour robots.txt. Rate-limit, cache and identify your user agent. Do not bypass captchas or use residential-proxy evasion. Stop on receipt of a notice and preserve logs.
- Never collect or store users' platform passwords or OTPs. Keep any on-device processing local and user-initiated (the user opens a page or shares a screenshot), with prominent disclosure. Hand off to the platform's own app or deep link for purchase instead of automating checkout.
- DPDP readiness: notice and consent flows, data minimisation, deletion on withdrawal, security safeguards, breach-response plan (obligations fully live around May 2027).
- Display "prices may vary; verify in app", timestamps and attribution ("price seen on X at time T"), and avoid "cheapest" claims without fees included. This aligns with the CCPA dark-pattern enforcement.
- App stores: no platform logos in the icon or name, a clear "not affiliated" disclaimer, and no accessibility-service automation.

### Gaps
- No Indian authority directly rates these approaches. The matrix is analytical judgement drawn from the precedents above.
- I did not determine whether any quick-commerce platform runs a public affiliate or partner API in 2026 (Amazon and Flipkart have affiliate programmes generally; their scope for Amazon Now or Flipkart Minutes is unverified).
