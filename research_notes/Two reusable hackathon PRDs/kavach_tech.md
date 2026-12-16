# Kavach-APK Responder: technical spike (static APK triage, risk explanation, fund-freeze complaint pack)

Researcher notes, 16 Dec 2026. Hands-on work ran in a Linux sandbox (4 cores, 15 GB RAM, Python 3.13.18, JDK 21) under `/tmp/claude-0/s/297463451786/scratchpad/kavach_spike/`, with **benign APKs only**: four open-source apps from F-Droid plus a harmless look-alike APK built from scratch for this spike. No live malware was downloaded, opened or run. No extracted host was ever resolved or contacted. Facts marked **[ran]** are my own observations from that sandbox; the scripts and outputs are in the scratchpad folder above (it may be cleared, so the load-bearing snippets are copied into these notes). Everything else carries a URL.

## 1. Static-analysis toolchain: versions, licences, APIs, what each extracts, and how fast (tested)

### Takeaway
A pure-Python core (androguard 4.1.4 for manifest, components, certificate and DEX strings, plus your own regexes and YARA) triages a 7–15 MB APK in **0.4–2.5 s** and catches everything the demo needs. jadx, apktool, quark-engine, APKiD and MobSF all work offline, but each is slower, noisier or scores the wrong thing. Use them as optional "deep evidence" sidecars, not as the verdict engine. MobSF's "security score" in particular is an app-security score: the benign SMS app scored worse (35) than the stealer look-alike (64).

### Cited Findings
**Versions and licences (as installed 16 Dec 2026)**
- androguard **4.1.4**, Apache Licence 2.0 (pip metadata) [ran]: [GitHub](https://github.com/androguard/androguard). The ReadTheDocs "latest" pages still document the **old 3.x module paths** (`androguard.core.bytecodes.apk.APK`, `androguard.core.bytecodes.dvm.DalvikVMFormat`): [androguard docs](https://androguard.readthedocs.io/en/latest/). In 4.1.4 the working imports are `from androguard.core.apk import APK`, `from androguard.core.dex import DEX` and `from androguard.misc import AnalyzeAPK` [ran]. Tell the coding agents not to trust the old docs.
- apktool **3.0.3** (jar downloaded from the GitHub release asset; `--version` printed 3.0.3) [ran]. The official blog says 3.0.3 is the last of the 3.0 line, and 3.0.0 dropped aapt1 and 32-bit support: [apktool blog](https://apktool.org/blog) and [Connor Tumbleson, 22 Feb 2026](https://connortumbleson.com/2026/02/22/apktool-v3-0-0-released/). 3.0.2 fixed **CVE-2026-39973**, a path-sanitising regression in `ResFileDecoder`: [NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-39973).
- jadx **1.5.6** (`jadx --version` printed 1.5.6), LICENSE file is Apache 2.0 [ran]. 1.5.6 appears on Maven Central dated 11 Jul 2026: [mvnrepository](https://mvnrepository.com/artifact/io.github.skylot/jadx-analysis/versions). **CVE-2026-42049** is RCE through Groovy code injection in jadx's export-to-Gradle feature, fixed in 1.5.6: [OSV](https://osv.dev/vulnerability/CVE-2026-42049).
- MobSF **4.7.2** (from `pyproject.toml` inside `opensecurity/mobile-security-framework-mobsf:latest`; image built 13 Dec 2026; **2.58 GB**) [ran]. Licence GPL-3.0. Documented run command: `docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest`, default login mobsf/mobsf: [MobSF GitHub](https://github.com/MobSF/Mobile-Security-Framework-MobSF).
- quark-engine **26.12.1**, GPLv3 (pip classifier) [ran]: [GitHub](https://github.com/quark-engine/quark-engine). `freshquark` fetched **282 rules** in 0.8 s [ran].
- APKiD **3.2.0**, licence "GPL & Commercial" (pip metadata) [ran]: [GitHub](https://github.com/rednaga/APKiD). It needs **yara-python-dex 1.1.0** (Apache 2.0; reports YARA 3.11.0): [yara-python-dex](https://github.com/MobSF/yara-python-dex). Installing plain `yara-python` in the same environment overwrites the `yara` module, and APKiD then fails with `rules file ... is incompatible with this version of YARA`. Fix: `pip uninstall yara-python yara-python-dex && pip install --force-reinstall --no-deps yara-python-dex` [ran].
- PDF and fonts: fpdf2 **2.9.0** (LGPL-3.0-only), uharfbuzz **0.57.0** (Apache 2.0), reportlab **5.1.3** (BSD) [ran]: [fpdf2](https://py-pdf.github.io/fpdf2/).
- Android build-tools **r36** and platform **android-36 r02** are downloadable from Google's SDK repository without Android Studio: [repository2-3.xml](https://dl.google.com/android/repository/repository2-3.xml) [ran].

**What each tool extracted from the benign set, and how fast [ran]**

Test set (SHA-256 recorded): `kavach_lookalike_demo.apk` (12,785 B, self-built), `org.woheller69.level_35.apk` (1.3 MB), `org.fossify.messages_27.apk` (6.8 MB; SMS app), `org.kde.kdeconnect_tp_13706.apk` (7.4 MB; notification listener, SMS and accessibility), `io.github.sds100.keymapper_297.apk` (15.2 MB; accessibility, notification listener, device admin). All four real apps came from `https://f-droid.org/repo/<pkg>_<versionCode>.apk`, with version codes looked up through `https://f-droid.org/api/v1/packages/<pkg>`: [F-Droid](https://f-droid.org/).

| Tool | Look-alike | Fossify Messages | What it gave |
|---|---|---|---|
| Own triage on androguard (`APK` + `DEX.get_strings()` + regex) | 0.016 s | 1.28 s (25,002 DEX strings) | Permissions; components with permission, actions and priority; certificate; URLs; IPs; Telegram token and API; Firebase; base64-decoded URLs; injection text. All 5 APKs in 6.8 s wall time. |
| Same, inside a `--network none` Docker worker | 2 APKs (look-alike + KDE) in 3.0 s cold | – | Same JSON. Image is 454 MB. Network blocked (`OSError [Errno 101] Network is unreachable`). |
| androguard `AnalyzeAPK` (full xrefs) | 0.0 s | 8.3 s (6,235 classes); xref queries 0.01 s | Callers of `SmsMessage.getMessageBody`, `createFromPdu`, `URL.openConnection`, `AccessibilityNodeInfo.performAction` (gives code-location evidence) |
| jadx 1.5.6 (`--no-res -j 4`) | 1.2 s (7 .java) | 14.8 s (5,113 .java) | Readable Java. Showed that javac constant-folds the whole bot URL into one string. |
| apktool 3.0.3 `d` | 1.1 s | 3.9 s | Decoded manifest, res, smali |
| APKiD 3.2.0 (5 APKs) | – | – | 3.7 s total. `compiler: r8` on all (even plain d8 output). `anti_vm: Build.FINGERPRINT check` and `manipulator: Resources Confusion` on **all four benign F-Droid apps**. |
| quark 26.12.1 (282 rules) | 2.3 s | 11.7 s | Look-alike: only 20–40% matches (it has no real code), "Low Risk". Fossify: 61 rules at 100% (labels collection 24, sms 8, calllog 6), still "Low Risk"; total_score −13 for both. |
| Own YARA rules (yara-python-dex) | match `Kavach_TelegramBot_Exfil_Indicator` | no match | <1 s per APK. Note: `dex.header.magic` comparisons silently failed on YARA 3.11; `uint32(0) == 0x0a786564` works. |
| MobSF 4.7.2 REST (upload + scan) | 4.2 s | 39.2 s (3.1 MB JSON) | Dangerous permissions, URLs, domains, Firebase URL, "secrets", manifest and code findings, scorecard, PDF (101 KB / 147 KB) |

- MobSF results [ran]: look-alike `security_score` **64** vs benign Fossify **35**. Manifest findings are app-security items: the only "high" was "installed on unpatched Android 7.0 [minSdk=24]", plus allowBackup and "High Intent Priority (999)" warnings. MobSF listed the full Telegram URL, token included, under `urls`. Under `secrets` it flagged only the base64 string, not the bot token. Firebase appeared only as "info". VirusTotal was `None`, because the container had no internet.
- MobSF REST endpoints exist in the 4.7.2 source (`mobsf/MobSF/urls.py`): `api/v1/upload`, `scan`, `report_json`, `download_pdf`, `scorecard`, `scans`, `search`, `delete_scan`, `compare`, `tasks`, plus dynamic-analysis and Frida endpoints [ran]. A static key passed as env `MOBSF_API_KEY` worked, with the key in the `Authorization:` header. Upload returns `{"hash": <md5>, "scan_type": "apk", ...}`, and `scan` takes `hash=` [ran].
- Running MobSF on a Docker `--internal` network blocked egress: the in-container DNS lookup failed. The host could still reach the API at `172.18.0.2:8000`, and MobSF logged "Internet Not Available. Skipping Update check" [ran].

### Run log (exact steps)
1. `python3 -m venv venv; venv/bin/pip install androguard quark-engine apkid yara-python fpdf2 uharfbuzz reportlab` (10.6 s). Then swapped `yara-python` for `yara-python-dex` as above.
2. `dockerd` started manually. `docker pull opensecurity/mobile-security-framework-mobsf:latest`. `docker network create --internal kavach-noegress`. `docker run -d --name mobsf --network kavach-noegress -e MOBSF_API_KEY=... <image>`.
3. Downloaded 4 F-Droid APKs, jadx-1.5.6.zip and apktool_3.0.3.jar (GitHub release asset URLs work; GitHub web and API pages returned 403 under the session's policy), build-tools_r36 and platform-36_r02 from dl.google.com.
4. Built the look-alike APK with `aapt2 compile/link` → `javac --release 11 -classpath android.jar` → `d8 --release --min-api 24` → `zipalign -p 4` → `apksigner sign` (keytool RSA-2048 self-signed, CN=KAVACH TEST FIXTURE). Took **~5 s**; `apksigner verify` passed.
5. Ran `kavach_triage.py` (androguard), jadx, apktool, APKiD, quark, YARA and MobSF REST on the set. Then `xref_probe.py` (AnalyzeAPK).
6. Built `kavach-worker:spike` from `mirror.gcr.io/library/python:3.13-slim`. Docker Hub returned **429 Too Many Requests** for `python:3.13-slim`, and pip inside `docker build` could not reach PyPI, so I used a local wheelhouse (`pip download` → `COPY wheels` → `pip install --no-index`) with `docker build --network none`. Ran it with `--network none --read-only --cap-drop ALL --security-opt no-new-privileges --pids-limit 64 --memory 1g --cpus 1 --tmpfs /tmp:size=64m -v inbox:/in:ro`.
7. Ran the SMS/UTR parser, risk scorer and complaint-pack PDF (fpdf2), rendered the pages with `pdftoppm`, and inspected them visually.

### Inferences
- **Verdict engine:** use your own androguard-based triage plus rules. Keep MobSF optional, behind the same no-egress network, for a "full technical report" PDF a police officer may like. Never show MobSF's appsec score as a malware score.
- quark's per-rule labels at ≥80% confidence (sms, calllog, collection) work as code evidence. Its overall `threat_level` should not drive the verdict.
- APKiD's packer and obfuscator labels help to explain "why the strings are empty". Its anti_vm and "Resources Confusion" labels are not malicious on their own.
- jadx and apktool only need to run on demand (an "open in code" evidence view), because they are the slowest step and both had 2026 CVEs. Pin 1.5.6 / 3.0.3+ and run them only in the sandbox.
- GPL-3.0 tools (MobSF, quark, APKiD) are fine to call as separate processes or services in a hackathon. If the team later distributes a combined binary, they need a licence review.

### Gaps
- apktool and quark-rules licences were not re-checked from their files in this session (apktool is commonly listed as Apache-2.0).
- The MobSF online docs page (`mobsf.github.io/docs`) renders client-side and could not be read; endpoints were taken from the running source instead.
- No Android emulator or dynamic analysis was tried. Behaviour on packed or malformed real samples (ZIP-header tricks, encrypted asset payloads) is untested, because no malware was used. androguard 4.1.4 pulls in `apkInspector 1.4.0` (Apache-2.0) as a dependency. Whether it rescues tampered ZIPs was not tested.

## 2. Indicators for Indian SMS-stealer and banker APKs (2024–2026), and extracting Telegram bot tokens without calling the API

### Takeaway
The 2025–26 Indian campaigns (RTO/e-challan, "MR ROBOT" and "Party" malware-as-a-service, GhostBat, wedding invites) share one core pattern: an SMS receiver (often high-priority) plus RECEIVE/READ/SEND_SMS, a hidden launcher, call forwarding via `*21*`, and exfiltration to Firebase, Telegram bots or raw-IP panels. Droppers add REQUEST_INSTALL_PACKAGES, QUERY_ALL_PACKAGES or a VPN service. Accessibility and notification-listener abuse appears in some families but not all. A Telegram token can be found with a regex, masked and hashed offline. The extractor must accept a `bot` prefix, because the token usually sits inside the URL.

### Cited Findings
- **RTO challan APK (CYFIRMA, 11 Dec 2025):** "RTO Challan_v10.0.apk", package com.ixstqn.android. Permissions BIND_VPN_SERVICE, REQUEST_INSTALL_PACKAGES, READ/RECEIVE/SEND_SMS, CALL_PHONE, READ_PHONE_STATE, REQUEST_IGNORE_BATTERY_OPTIMIZATIONS. Activity uses the "INFO" category instead of LAUNCHER (hidden icon). C2 `jsonserv.xyz` with "C2 URLs split into fragmented Base64 chunks". Fake screens collect Aadhaar, PAN, card details plus ATM PIN, and UPI PIN. Recommendations include disabling call forwarding: [CYFIRMA](https://www.cyfirma.com/research/rto-challan-fraud-a-technical-report-on-apk-based-financial-and-identity-theft).
- **Multi-stage RTO campaign (Seqrite, 4 Feb 2026):** distributed mainly via WhatsApp, with each stage a separate APK. Stage 3 does "SMS forwarding, notification theft, and call redirection". Firebase is used for C2 and remote configuration. About 7,400 devices infected. Quick Heal detects it as Android.Dropper.A: [Seqrite](https://seqrite.com/blog/inside-a-multi-stage-android-malware-campaign-leveraging-rto-themed-social-engineering).
- **MR ROBOT malware-as-a-service (CloudSEK, 28 Oct 2026):** built through a Telegram "APK Shield" bot. Inner trojan permissions RECEIVE/READ/SEND_SMS, CALL_PHONE, MANAGE_OWN_CALLS, READ_PHONE_STATE, RECEIVE_BOOT_COMPLETED; dropper REQUEST_INSTALL_PACKAGES, QUERY_ALL_PACKAGES. High-priority SMS receiver. `*21*<number>#` call forwarding (active on 58% of one affiliate's victims). Firebase RTDB is the C2, with Telegram as "a second channel". An embedded Firebase config and a hard-coded Telegram bot handle. 153 devices and 5,407 intercepted SMS for one affiliate. CloudSEK advises against relying on certificate-hash blocklists because builds use throwaway certificates: [CloudSEK MR ROBOT](https://www.cloudsek.com/blog/inside-mr-robot-malware-as-a-service-targeting-indian-bank-customers).
- **"Party" panel (CloudSEK, 20 Nov 2026):** the dropper disables the Play Protect verifier and installs the payload while posing as the Play Store. It "XOR-decrypts a 4.4 MB asset into a second APK" (the strings that matter are not in the outer DEX). The stealer forwards every SMS "to the C2, to Telegram and to an operator phone number". `**21*` call forwarding. No launcher icon. Restarts on nine boot and power events. Panel on a raw IP and port `:8080` with a `ws://` C2. "13 Telegram bots". Victims are told to dial ##002# and report to cybercrime.gov.in or 1930: [CloudSEK Party](https://www.cloudsek.com/blog/inside-party-panel-android-banking-trojan-targeting-indian-banks).
- **GhostBat RAT (Cyble CRIL, Oct 2025):** fake mParivahan/RTO apps. Devices register through a Telegram bot ("GhostBatRat_bot"). Over 40 samples. Anti-analysis via **ZIP header manipulation**, string obfuscation, native code and anti-emulation. These are search-result summaries only, because the Cyble page showed a verification interstitial: [Cyble](https://cyble.com/blog/ghostbat-rat-inside-the-resurgence-of-rto-themed-android-malware/), [SecurityOnline summary](https://securityonline.info/ghostbat-rat-android-malware-targets-indian-users-with-fake-rto-apps-and-telegram-bot-c2/).
- **Wedding-invite APKs:** K7 documented "Wedding Invitation.apk" (SpyMax, an accessibility keylogger RAT) sent to Indian users over WhatsApp. This is a search summary; the post itself was not opened: [K7 Labs](https://labs.k7computing.com/index.php/spymax-a-fake-wedding-invitation-app-targeting-indian-mobile-users/). Kaspersky's **Tria Stealer** (30 Jan 2025) uses the same lure with READ_SMS, RECEIVE_SMS, READ_CALL_LOG, SYSTEM_ALERT_WINDOW, RECEIVE_BOOT_COMPLETED and later BIND_NOTIFICATION_LISTENER_SERVICE. It exfiltrates through the Telegram `sendMessage` API with "a different Telegram bot for each sample" (32 bot entries in the IOCs). Note: it targets **Malaysia and Brunei, not India**: [Securelist](https://securelist.com/tria-stealer-collects-sms-data/115295/).
- **Platform signals:** Google's India pilot of enhanced fraud protection (Oct 2024) blocks *sideloaded* installs that request RECEIVE_SMS, READ_SMS, notification-listener or Accessibility permissions (search summary): [Google India blog](https://blog.google/intl/en-in/products/launching-enhanced-fraud-protection-pilot-in-india/), [TechCrunch](https://techcrunch.com/2024/10/03/google-pilots-blocking-some-sideloaded-apps-in-india). Android 13+ "restricted settings" deny Accessibility and notification-listener access to sideloaded apps unless the user taps "Allow restricted settings": [Google help](https://support.google.com/android/answer/12623953?hl=en). The status of the stronger Android 15 Enhanced Confirmation Mode is unclear in the sources: [Android Authority](https://www.androidauthority.com/android-15-enhanced-confirmation-mode-3436697).
- **Telegram token format:** "The token looks something like `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`". Requests take the form `https://api.telegram.org/bot<token>/METHOD_NAME`. Current version is Bot API 10.5 (22 Nov 2026): [Telegram Bot API](https://core.telegram.org/bots/api). Telegram takes abuse reports at abuse@telegram.org (include `t.me/...` or `@...` links) and impersonation reports via @NoToScam: [Telegram FAQ](https://telegram.org/faq).
- **Offline token extraction, tested [ran]:** regex `(?:(?<=bot)|(?<![A-Za-z0-9_]))(\d{6,12}):([A-Za-z0-9_-]{35})(?![A-Za-z0-9_-])`. Output `bot_id` plus a masked secret (`0000000000:AAka...00`) and the SHA-256 of the full token, for de-duplication across cases. The same substitution is applied to *every* URL indicator. My first version used `(?<![\w])` and **missed** the token inside `.../bot<id>:<secret>/sendMessage`, which then leaked unmasked in the URL list. javac constant-folding put the whole bot URL into the DEX string pool, so the token appeared twice. The YARA rule `/[0-9]{8,10}:AA[A-Za-z0-9_-]{33}/` also matched. Never call `getMe`, `getUpdates` or anything else on api.telegram.org: verifying or reading a criminal's bot is a decision for police, not a consumer tool.

### Inferences
- Rule set for the MVP:
  - **Strong signals:** SMS_RECEIVED receiver (especially priority ≥ 999), Telegram token or API string, `*21*` / `**21*` call-forward strings, no LAUNCHER activity, lure name (challan/RTO/parivahan/KYC/wedding/invitation/PM-Kisan/electricity/bank), base64-split URLs, prompt-injection text.
  - **Capability signals:** RECEIVE/READ/SEND_SMS, BIND_ACCESSIBILITY_SERVICE, BIND_NOTIFICATION_LISTENER_SERVICE, SYSTEM_ALERT_WINDOW, REQUEST_INSTALL_PACKAGES, BIND_VPN_SERVICE, CALL_PHONE / MANAGE_OWN_CALLS, boot receivers, Firebase RTDB or raw-IP URLs.
- Add two detectors not yet in the spike script: (a) call-forward USSD strings (`\*21\*`, `\*\*21\*`, `##21#`, `##002#`); (b) `has_launcher=false`. Both are cheap and backed by CloudSEK and CYFIRMA.
- Droppers ("Party", Seqrite) keep the real payload in an encrypted asset. Static triage of the outer APK will see REQUEST_INSTALL_PACKAGES plus a large high-entropy asset and little else. Report that honestly as "installer for a hidden app", and add an asset-entropy check.
- Lockdown checklist items backed by these reports: uninstall the app; revoke SMS, Accessibility and notification access; check device admin; dial ##21# / ##002# to cancel call forwarding; block cards and UPI; then call 1930.

### Gaps
- I did not open the Cyble GhostBat or K7 SpyMax primary pages (interstitial / not fetched); the details come from search summaries.
- I found no 2024–26 McAfee or Zimperium India-specific write-up within budget, and no CERT-In advisory text for these APK families.
- The current status of Google's India sideload-blocking pilot in late 2026 is not confirmed.

## 3. Safe test corpus, legal use, and the harmless look-alike demo APK (plus safe-handling rules)

### Takeaway
A hackathon team does not need real malware. Use (1) benign F-Droid apps that legitimately hold the scary permissions (SMS app, KDE Connect, Key Mapper) as false-positive tests, and (2) a self-built inert look-alike APK with the full stealer permission pattern and fake indicators (built here in 5 s, 12.8 KB). AndroZoo and Drebin need an institutional application. MalwareBazaar is free but means handling live samples. CIC-AndMal2017 is "publicly available for researchers" but is 2015–17 data, not Indian stealers.

### Cited Findings
- **AndroZoo:** apply by email from a university or research-institution address (personal Gmail is refused), with a permanent faculty or staff member agreeing to the conditions. No redistribution, no commercial use, no app marketplace. The API key is personal, expires after 6 months, and allows up to 500,000 downloads per period: [AndroZoo access](https://androzoo.uni.lu/access).
- **Drebin:** 5,560 apps from 179 families (Aug 2010–Oct 2012). Access is by email from a university account, and students must have their advisor ask. No sharing without permission: [Drebin](https://drebin.mlsec.org/).
- **CIC-AndMal2017:** 10,854 samples (4,354 malware, 6,500 benign) covering Adware, Ransomware, Scareware and **SMS Malware** across 42 families, with network flows from CICFlowMeter. "Publicly available for researchers"; cite Lashkari et al., ICCST 2018: [UNB CIC](https://www.unb.ca/cic/datasets/andmal2017.html).
- **MalwareBazaar:** free under "fair use principles", with a limit of 2,000 file downloads per IP per day. Bulk exports are ZIPs with password "infected". Commercial use may need a paid plan: [abuse.ch FAQ](https://bazaar.abuse.ch/faq/).
- **Look-alike APK, built and tested [ran]:** package `com.kavachdemo.fakechallan`, label "Challan Demo (KAVACH TEST)". 11 permissions (RECEIVE/READ/SEND_SMS, READ_PHONE_STATE, READ_CONTACTS, INTERNET, RECEIVE_BOOT_COMPLETED, FOREGROUND_SERVICE, REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, SYSTEM_ALERT_WINDOW, QUERY_ALL_PACKAGES). Components: SMS_RECEIVED receiver at priority 999, boot receiver, an Accessibility service (`canRetrieveWindowContent=true`) and a notification listener. **All method bodies are empty or log-only. There is no network code, and SMS content is never read.** Inert strings: fake token `0000000000:AAkavach-DEMO-fake-token-not-real00`, `https://api.telegram.org/bot` + token + `/sendMessage`, chat id `-1000000000000`, `https://c2.kavach-demo.invalid/api/upload`, `http://203.0.113.10:8080/gate.php`, a base64-encoded `.invalid` URL, a Firebase-style RTDB URL, `+910000000000`, and two prompt-injection strings (one in DEX, one in `strings.xml`). The triage flagged every intended signal and MobSF listed the URLs and domains. The `.invalid` TLD and 203.0.113.0/24 are reserved for documentation and testing: [RFC 2606](https://www.rfc-editor.org/rfc/rfc2606), [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737) (RFCs cited from knowledge, not opened in this session).
- Benign apps that look "malicious" by permissions alone [ran]:
  - KDE Connect 1.37.6: READ_SMS, RECEIVE_SMS, SEND_SMS, READ_CALL_LOG, Accessibility, notification listener, REQUEST_INSTALL_PACKAGES, SYSTEM_ALERT_WINDOW.
  - Key Mapper 4.7.2: Accessibility, notification listener, device admin, SEND_SMS, CALL_PHONE.
  - Fossify Messages: SMS_DELIVER receiver (default-SMS role), READ/RECEIVE/SEND_SMS.
  - All are open source on [F-Droid](https://f-droid.org/).
- Android developer verification starts in Brazil, Indonesia, Singapore and Thailand (30 Sep 2026), with global expansion planned for 2027. ADB installs of unverified apps stay allowed (search summary): [Android Developers Blog](https://android-developers.googleblog.com/2026/03/android-developer-verification-rolling-out-to-all-developers.html).

### Inferences
- **Recommended corpus:** 3–5 benign F-Droid apps, the look-alike, plus 2–3 variants of it built at the event: (a) "dropper" variant with REQUEST_INSTALL_PACKAGES and a random-bytes asset; (b) "obfuscated" variant with base64-split URLs and no launcher; (c) "clean" variant with the same lure name but no permissions. Leave out AndroZoo and Drebin: students cannot get them in weeks without a faculty sponsor, and redistribution is banned. Use CIC-AndMal2017 only if a judge asks about ML, and say plainly that it is old.
- **Safe-handling rules (to put in the PRD):**
  1. No live malware on team laptops. If a judge hands over a real sample, analyse it only in the `--network none` worker and never install it.
  2. Store uploads as `<sha256>.bin` in a quarantine folder with no execute bit. Never keep the `.apk` name. Delete after N days.
  3. Never resolve, ping or fetch any extracted URL, IP, Firebase project or Telegram endpoint. Defang them in all outputs (`hxxp`, `[.]`).
  4. Mask Telegram tokens everywhere; keep only bot_id plus hash.
  5. Pin and sandbox the parsers, which had CVEs in 2026.
  6. Leave out real RTO or Parivahan logos from the look-alike (impersonation).
  7. Label the demo APK "KAVACH TEST FIXTURE" in its manifest comment, signer CN and UI text, as done here.
  8. Install the demo APK only on an emulator via ADB, if at all.
- The look-alike's Firebase-style hostname uses the real `firebaseio.com` domain. It is never contacted, but a `.invalid` host is safer for public demos.
- Events that require code written at the event (context.md) mean the look-alike's source should be re-typed or regenerated at the event, or declared as a test fixture. The build itself takes 5 s.

### Gaps
- I did not verify whether MalwareBazaar's 2026 API needs an Auth-Key (the FAQ does not say).
- The CIC dataset's exact licence text was not found (only "publicly available for researchers").

## 4. Risk scoring, plain-language explanation (Tamil/English), LLM use and prompt-injection risk

### Takeaway
Compute the score in deterministic code from explainable rules, and cap it at MEDIUM unless a "strong" signal (SMS interception, exfiltration channel, lure name, anti-AI text) is present. That gating took KDE Connect from a false HIGH (80) to MEDIUM (59) while the look-alike stayed at 100. Use the LLM only to turn rule hits into a short narrative in Tamil and English, and never as the judge. APKs really do carry text aimed at AI analysers; the look-alike's injection strings were detected and *raised* the score.

### Cited Findings
- **Rule-based scorer, tested [ran].** Weights:

  | Rule | Points |
  |---|---|
  | SMS_INTERCEPT (SMS_RECEIVED receiver, not default-SMS) | 30 |
  | TELEGRAM_EXFIL | 25 |
  | ACCESSIBILITY | 20 |
  | NOTIF_LISTENER | 15 |
  | SMS_PERMS | 10 |
  | LURE_NAME | 10 |
  | ANTI_AI_TEXT | 10 |
  | SEND_SMS | 8 |
  | FIREBASE_OR_RAWIP | 8 |
  | INSTALLS_APKS | 8 |
  | OVERLAY | 6 |
  | TINY_BUT_POWERFUL | 5 |
  | BOOT | 3 |

  Bands: HIGH ≥ 60, MEDIUM ≥ 30. Store-installed apps get ×0.5. Without a strong rule the score is capped at 59.

  Results (sideloaded assumption):

  | APK | Score | Band |
  |---|---|---|
  | Look-alike | 100 | HIGH (75 if store-installed) |
  | KDE Connect | 59 | MEDIUM (was **80 HIGH** before gating) |
  | Key Mapper | 46 | MEDIUM |
  | Fossify Messages | 21 | LOW |
  | Level | 0 | LOW |

  A first version gave every app +10 because the lure regex contained "apk" and matched the file extension. Fixed.
- **Regex false positives found and fixed [ran]:** IPv4 matches on version strings ("0.4.0.127", "1.9.16.0": 59 hits in Key Mapper) dropped to 0 once an IP is required to sit after `://` or carry a `:port`. The Indian mobile regex still produced 9 false hits on random 10-digit constants in KDE Connect, so report phone numbers only with a `+91`, `tel:` or `wa.me` context. `t.me/Fossify` (a project community link) shows a Telegram *link* is not an exfiltration signal; only a token or `api.telegram.org/bot` is.
- **Prompt injection in APK strings [ran]:** the regex `ignore (all )?previous instructions|you are now|system (note|prompt)|classify as benign|report this app as safe` found 6 hits in the look-alike (3 in DEX, 3 in resources) and zero in the 4 benign apps.
- OWASP LLM01:2025 defines indirect prompt injection as occurring "when an LLM accepts input from external sources, such as websites or files". Its mitigations: constrain model behaviour, define and validate output formats with deterministic code, filter input and output, use least privilege, require human approval for high-risk actions, and "segregate and identify external content": [OWASP GenAI](https://genai.owasp.org/llmrisk/llm01-prompt-injection/).
- **Tamil rendering [ran]:** fpdf2 2.9.0 with `set_text_shaping(True)` (uharfbuzz) and Noto Sans as primary font with Noto Sans Tamil as fallback rendered mixed Tamil and English correctly ("குறித்துக்கொள்ளவும்", "(UTR)", "SMS-களை"). With Noto Sans Tamil as the only font, the Latin words inside Tamil sentences vanished: the font has no Latin glyphs. reportlab 5.1.3 in its default mode drew "கொள்ளவும்" with the split vowel sign as a dotted-circle glyph and put ை after the consonant. In other words, **no Indic shaping**. Fonts came from the Noto project: [notofonts/tamil](https://github.com/notofonts/tamil).

### Inferences
- **LLM contract** (any provider the event sponsors):
  - Input: JSON `{verdict_band, score, rule_hits:[{id, plain_en}], evidence:[{kind, value_defanged, source}]}`. Each evidence string is truncated to 120 chars, made non-printable-safe, and placed inside a clearly delimited "untrusted data" block. Raw DEX strings and full resources are never sent.
  - Output: JSON `{summary_en, summary_ta, steps:[...]}`, validated against a schema. The score and band are copied from code and never generated.
  - If the output mentions "safe"/"benign" while band = HIGH, or fails validation, fall back to pre-written per-rule sentences (the scorer already holds English and Tamil templates per rule).
- Tamil quality: pre-write and human-check the 13 rule sentences and the lockdown steps in Tamil, so the demo works with the LLM switched off. Let the LLM only stitch them into 2–3 sentences.
- Show injection text found inside an APK as an *anti-analysis* indicator ("this app tries to trick AI scanners"). Judges tend to find this memorable.
- Use a gated score plus a confidence note ("capabilities only, no theft evidence found") rather than ML. A learned model trained on CIC-AndMal2017 would not reflect 2026 Indian families.

### Gaps
- No LLM was called in this spike (no API key; none needed for the design), so Tamil output quality and injection resistance of a specific model are **untested**.
- No published Indian-stealer ground-truth set was found to measure precision and recall; the scorer's weights are hand-set.

## 5. Complaint pack for 1930 / cybercrime.gov.in, bank hold/lien letter, Chakshu, and the phone user flow

### Takeaway
The pack should be a pre-filled, user-confirmed bundle, not an auto-filing bot. Its first page carries the transactions to read out to the 1930 operator (bank, date-time, amount, UTR/RRN, beneficiary UPI or account). It also holds suspect identifiers (defanged URLs, numbers, masked Telegram bot id, APK SHA-256), device and app info, a bank letter asking to block channels and hold the disputed amount, and Chakshu text for the scam *message*. A mobile web app (PWA) that parses pasted or shared bank SMS on the device fits Play policy and privacy better than an Android app with READ_SMS.

### Cited Findings
- **Fields for NCRP/1930** (secondary guides, because the portal itself could not be opened; all from one search summary that did not tie each quote to a specific site, so check each page before quoting it): bank, wallet or merchant name, "12-digit transaction Id/UTR number", date of transaction, fraud amount: [Ujjivan SFB guide](https://www.ujjivansfb.bank.in/banking-blogs/personal-finance/cyber-crime-portal-online-fraud-report), [Canara Bank advisory](https://canarabank.com/UploadedFiles/Pdf/(57)%20Special%20Advisory%20Cyber%20Jagrookta%20Divas-April%202023.pdf). The account, wallet, merchant or UPI ID debited, transaction id and date. After the call, an acknowledgement number arrives by SMS or mail, and the complaint must be completed on cybercrime.gov.in **within 24 hours** (NIC instructions PDF, search snippet only, the file returned 503): [NIC](https://nicdc.in/images/instructions_citizenreportingcyberfrauds_nw.pdf). Exact amount and date-time of the debit, with screenshots, bank statement and fraudster communication as attachments: [Bajaj Finserv](https://www.bajajfinserv.in/report-cyber-crime-india), [Newschecker](https://newschecker.in/scam-watch/got-scammed-online-heres-what-you-can-do).
- **Reference formats:** UPI shows a 12-digit RRN, often called a UTR. NEFT UTRs are 16 characters (IFSC prefix, "N", year, Julian day, sequence). RTGS UTRs are 22 characters: [EximPe](https://eximpe.com/blog/banking-payments/utr-number-neft-rtgs-imps-upi-payment-modes), [Angel One](https://www.angelone.in/knowledge-center/income-tax/rrn-number-in-upi-transactions) (sources conflict on RTGS length; most say 22).
- **Freeze, lien and refund rules:** the MHA SOP of 2 Jan 2026 under I4C/NCRP. CFCFRMS traces and marks the disputed money, and any lien should be "limited to the disputed sum". Refunds can proceed without a court order for frauds below ₹50,000, and banks should lift freezes within 90 days without a judicial order. Grievances escalate after 15 days: [LiveLaw](https://www.livelaw.in/articles/cfcfrms-reading-mha-new-account-freeze-sop-537503). Courts have confined liens to the disputed amount (Allahabad HC, Aug 2026; search summary): [LiveLaw](https://www.livelaw.in/high-court/allahabad-high-court/cyber-fraud-allahabad-hc-bank-lien-disputed-amount-mha-sop-545790). The Supreme Court directed release of frozen funds within 48 hours of a refund order (search summary): [Inc42](https://inc42.com/buzz/sc-asks-banks-to-release-frozen-cyber-fraud-funds-in-48-hours/).
- **Chakshu (Sanchar Saathi):** asks for the number or sender, the medium (call/SMS/WhatsApp), date and time, suspected links and a description. A screenshot is optional. OTP verification of the reporter. Bank guides say it covers communications from the last 30 days. It is **for suspected fraud communication, not money already lost**; that goes to 1930 / cybercrime.gov.in: [Sanchar Saathi SFC](https://sancharsaathi.gov.in/sfc/), [HDFC guide](https://www.hdfc.bank.in/important-messages/reporting-of-suspicious-fraudulent-communication).
- **Play policy:** apps may request SMS or Call Log permissions only if "actively registered as the default SMS, Phone, or Assistant handler", or under narrow exceptions declared in the Permissions Declaration Form: [Play Console Help](https://support.google.com/googleplay/android-developer/answer/10208820).
- **SMS→transaction parser, tested on 6 synthetic bank SMS [ran]** in SBI, HDFC, ICICI, IOB, Canara and Axis styles (`VM-SBIINB-S` style headers with the TRAI `-S` suffix). The first pass got complete rows for only 2 of 5 debits: the sender-to-bank mapping picked the "-S" suffix, and "debited by 24999.00", "Ref 6346…", "UPI:6346…" and "12Dec26" did not match. After fixes, **5/5 debits** gave bank, amount, mode (UPI/IMPS/NEFT), 12-digit RRN or 16-character NEFT UTR, last digits of the account and date. The OTP SMS was correctly skipped. Beneficiary *names* ("RAMESH K") were not captured. A fallback "any 12-digit number (guess)" path is flagged for user confirmation.
- **PDF pack, tested [ran]:** fpdf2 produced a 2-page, 32.7 KB A4 PDF in 0.5 s.
  - Page 1: Tamil and English "call 1930 first" instruction, victim and device block, APK name, package and SHA-256, transactions table with total (₹2,98,998), defanged suspect identifiers with the masked bot token, and the behaviour explanation in Tamil and English.
  - Page 2: bank letter asking to block card, UPI and net banking, record an unauthorised electronic transaction, and co-ordinate a hold through CFCFRMS, listing each UTR.
  - Quirks: `multi_cell` needs `new_x='LMARGIN'` or the next call fails with "Not enough horizontal space"; table bold headings need a bold font file. pdftotext confirmed the unmasked token was absent.
- The earlier evidence base on why the golden hour matters (Thanjavur ₹12.5 lakh RTO APK; Hyderabad golden-hour recoveries) is in `research_notes/Software only picks and schedule/sw2_devquest_hacknexus_kairos_hack2027.md`, citing [DT Next](https://www.dtnext.in/news/tamilnadu/thanjavur-farmer-loses-rs-125-lakh-to-rto-challan-scam) and [NewsMeter](https://newsmeter.in/crime/golden-hour-reporting-helps-hyderabad-victims-get-back-623-l-in-apk-scam-cases-759699).

### Inferences
- **User flow (PWA, Tamil-first, works on a borrowed phone):**
  1. "Did you install an APK? / Did money leave?"
  2. Panic-first lockdown card: airplane mode or SIM out if OTPs are still arriving; uninstall; revoke Accessibility, notification and SMS access; check device admin; dial ##21# / ##002#; block card and UPI from the bank's IVR.
  3. "Call 1930 now" button, with the UTR sheet on screen to read out.
  4. Upload the APK (share sheet or file picker) for triage.
  5. Paste bank SMS, parsed **in the browser**, so only the parsed rows go to the server. The user confirms each row.
  6. Download the pack PDF, plus a copy-ready text block for the NCRP form fields and Chakshu.
- Do not build an Android app that reads the inbox: Play policy blocks non-default-SMS apps, and an inbox upload would contain OTPs and private messages. If an Android client is wanted, use the share target (user selects SMS → Share → Kavach) or screenshot OCR.
- Present the bank letter as a template ("request to block channels and raise a dispute; co-ordinate hold via 1930/CFCFRMS"). Under the SOP, liens are placed by the police and CFCFRMS process, not by a citizen letter. Do not promise freezes or refunds.
- No public NCRP API was found, so the product must not claim to file complaints. It pre-fills and the user submits.

### Gaps
- cybercrime.gov.in (WebFetch 503; curl connection failed), the NIC instructions PDF, the West Bengal "Golden Hour" advisory PDF and the MP SOP PDF were **not opened**, so the exact NCRP form field list and upload limits are unverified.
- Whether a PWA can receive *files* via the Web Share Target API on Indian Android browsers (Chrome, Samsung Internet) was not tested.
- The current official bank-SMS formats were not collected; the parser was tested only on synthetic messages written for this spike.

## 6. Architecture, data model, APIs, LLM placement, and module boundaries for four parallel AI agents

### Takeaway
The architecture is four services behind one OpenAPI contract: (1) FastAPI upload/case API with quarantine storage; (2) a stateless analysis worker image run per job with `--network none --read-only --cap-drop ALL` (tested: 3 s cold for two APKs); (3) a report service with the rule scorer, the LLM explainer and fpdf2 PDF; (4) a Tamil/English PWA. Fixture JSONs from the benign APKs and the look-alike let all four agents work in parallel from hour 1.

### Cited Findings
- **Worker isolation that worked [ran]:** `docker run --rm --network none --read-only --cap-drop ALL --security-opt no-new-privileges --pids-limit 64 --memory 1g --cpus 1 --tmpfs /tmp:size=64m -v <inbox>:/in:ro kavach-worker <apk...>`. JSON goes to stdout. Socket connect fails with ENETUNREACH. The image (python:3.13-slim + androguard 4.1.4 from a local wheelhouse) is 454 MB and builds in 13 s with `--network none`.
- **Optional MobSF sidecar [ran]:** MobSF 4.7.2 on a Docker `--internal` network (no egress), driven via `POST /api/v1/upload` → `POST /api/v1/scan (hash)` → `/api/v1/report_json`, `/api/v1/download_pdf`, `/api/v1/scorecard`, with the key from `MOBSF_API_KEY` in the `Authorization` header.
- **Registry pitfalls [ran]:** Docker Hub returned 429 for an anonymous pull of `python:3.13-slim`; `mirror.gcr.io/library/python:3.13-slim` and `public.ecr.aws/docker/library/python:3.13-slim` both worked. pip inside `docker build` had no route to PyPI here.
- OWASP's least-privilege and output-validation guidance applies to the LLM step: [OWASP LLM01](https://genai.owasp.org/llmrisk/llm01-prompt-injection/).

### Inferences
**Components and APIs (proposed)**
- `POST /api/v1/cases` → `{case_id}`. `POST /api/v1/cases/{id}/apk` (multipart, ≤100 MB, magic-check `PK\x03\x04`; store as `quarantine/<sha256>.bin`, mode 0400) → `{sample_sha256, job_id}`.
- `GET /api/v1/jobs/{job_id}` → `queued|running|done|failed`. `GET /api/v1/cases/{id}/triage` → TriageResult (schema below). `GET /api/v1/cases/{id}/explain?lang=ta|en` → `{summary, steps[]}`.
- `POST /api/v1/cases/{id}/transactions` (rows parsed client-side, or raw pasted text if the user consents). `PATCH /api/v1/cases/{id}/transactions/{tid}` (user confirms or edits).
- `POST /api/v1/cases/{id}/pack` → `{pack_id}`. `GET /api/v1/packs/{pack_id}.pdf`. `GET /api/v1/cases/{id}/ncrp_text` (copy blocks for each NCRP field and for Chakshu).
- `DELETE /api/v1/cases/{id}` (deletes sample and PII; default retention 7 days).
- Queue: Redis + RQ, or a DB-polled jobs table (simpler at a hackathon). The worker's job timeout is 120 s; it kills the container on timeout.

**Data model (proposed)**
- `Case(id, created_at, lang, district, state, status, consent_flags)`
- `ApkSample(sha256, case_id, size, original_name_hash, received_via, received_at, stored_path, deleted_at)`
- `TriageResult(sample_sha256, tool_versions{androguard, rules}, package, app_name, version, min_sdk, target_sdk, cert_sha256, cert_subject, permissions[], components[{type, name, permission, exported, actions[], priority[]}], signals{sms_receiver, accessibility_service, notification_listener, device_admin, boot_receiver, default_sms_role, has_launcher, telegram_token, telegram_api, firebase_db, raw_ip_url, call_forward_ussd, prompt_injection_text}, indicators[{kind, value_masked_defanged, source: dex|resources|manifest, b64_decoded, sha256?}], timing)`
- `RiskAssessment(sample_sha256, score, band, rule_hits[{id, points}], capped: bool, scorer_version)`
- `Explanation(case_id, lang, text, source: llm|template, validated: bool)`
- `Transaction(id, case_id, bank, sender_id, datetime, amount_inr, mode, utr_or_rrn, debited_acct_last4, beneficiary, confidence, user_confirmed)`
- `SuspectIdentifier(case_id, kind: phone|url|upi|telegram_bot|apk_hash|firebase, value_defanged, origin: apk|sms|user)`
- `ComplaintPack(id, case_id, ncrp_ack_no?, created_at, pdf_path, sha256)`
- `AuditLog(case_id, actor, action, at)`

**Four-agent split (each agent owns one folder; the shared contract is written in the first 2 hours)**
- **Agent A, contracts + sandbox + corpus:** `openapi.yaml`, `schemas/triage.schema.json`, `schemas/case.schema.json`; the worker Dockerfile with the wheelhouse; the look-alike APK source plus `build.sh` and its variants; `fixtures/*.triage.json` produced from the 5 test APKs; a CI check that the worker has no network.
- **Agent B, static analyser + scorer:** `kavach_triage` (androguard manifest, components, cert, DEX and resource strings), regexes (token with `bot` lookbehind, URL, IP-with-port, Firebase, USSD `*21*`, injection), launcher check, asset-entropy check, YARA rules, the gated rule scorer with per-rule English/Tamil templates, and golden tests against the fixtures (look-alike = HIGH, KDE = MEDIUM, Level = LOW).
- **Agent C, case + complaint pack:** SMS/UTR parser (JS for in-browser use plus a Python mirror for tests), transaction confirmation logic, fpdf2 pack (Noto Sans + Noto Sans Tamil fallback, shaping on), bank letter, NCRP copy blocks, Chakshu text, and the synthetic SMS seed set (≥30 formats).
- **Agent D, PWA + explainer:** Tamil-first mobile UI (lockdown checklist, 1930 call button, upload, SMS paste, pack download); the `/explain` service with schema-validated LLM output and template fallback; the injection red-team test, where the look-alike's strings must not change band or text.
- **Mocks:** B and D start from `fixtures/kavach_lookalike_demo.triage.json` (copy of this spike's output shape). C starts from `fixtures/sms_seed.json` (the 6 synthetic SMS above plus new ones). D mocks `/pack` with a static PDF.

**LLM placement:** only in `/explain` (narrative), and optionally to help parse oddly formatted bank SMS into the Transaction schema, always shown to the user for confirmation. It is never used for the score or band, and never given raw APK strings.

### Gaps
- No load test was done. Concurrent jobs are limited by the per-container 1 CPU / 1 GB settings chosen here, which are not tuned.
- I did not measure whether running MobSF inside the event's network or laptop budget is practical (2.58 GB image; 39 s per 7 MB APK).

## 7. Risk list (technical, legal, product)

### Takeaway
The biggest risks are: false confidence (obfuscated droppers look clean statically; benign power-user apps look malicious); leaking or verifying criminal infrastructure (tokens, URLs); privacy of SMS and PII; prompt injection; overclaiming what the 1930 pack can achieve; and event rules on pre-written code.

### Cited Findings
- **False negatives:** C2 split into base64 fragments and control-flow obfuscation ([CYFIRMA](https://www.cyfirma.com/research/rto-challan-fraud-a-technical-report-on-apk-based-financial-and-identity-theft)); payload XOR-encrypted in an asset ([CloudSEK Party](https://www.cloudsek.com/blog/inside-party-panel-android-banking-trojan-targeting-indian-banks)); dynamic C2 URL retrieval ([CloudSEK MR ROBOT](https://www.cloudsek.com/blog/inside-mr-robot-malware-as-a-service-targeting-indian-bank-customers)); ZIP header manipulation (GhostBat; search summary via [SecurityOnline](https://securityonline.info/ghostbat-rat-android-malware-targets-indian-users-with-fake-rto-apps-and-telegram-bot-c2/)); multi-stage droppers ([Seqrite](https://seqrite.com/blog/inside-a-multi-stage-android-malware-campaign-leveraging-rto-themed-social-engineering)).
- **False positives [ran]:** KDE Connect scored 80/HIGH before gating. APKiD's anti_vm and "Resources Confusion" labels fire on benign apps. MobSF rated the benign SMS app (35) below the look-alike (64).
- **Leaks [ran]:** the first triage version leaked the full fake token inside a URL indicator, and MobSF's report also contains the full token URL. Masking must be applied to every output path (JSON, PDF, logs, LLM prompt).
- **Tool vulnerabilities:** jadx CVE-2026-42049 ([OSV](https://osv.dev/vulnerability/CVE-2026-42049)) and apktool CVE-2026-39973 ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-39973)).
- **Prompt injection:** [OWASP LLM01](https://genai.owasp.org/llmrisk/llm01-prompt-injection/). Injection strings were present in the test APK [ran].
- **Platform and policy:** Play SMS-permission policy ([Play Console Help](https://support.google.com/googleplay/android-developer/answer/10208820)); Android developer verification (ADB still allowed) ([Android Developers Blog](https://android-developers.googleblog.com/2026/03/android-developer-verification-rolling-out-to-all-developers.html)).
- **Outcome claims:** freezes and liens are run by police and CFCFRMS, limited to the disputed sum, with no-court-order refunds only below ₹50,000 ([LiveLaw on MHA SOP](https://www.livelaw.in/articles/cfcfrms-reading-mha-new-account-freeze-sop-537503)). Chakshu is not for money already lost ([HDFC](https://www.hdfc.bank.in/important-messages/reporting-of-suspicious-fraudulent-communication)).
- **Dataset terms:** AndroZoo bans redistribution and commercial use ([AndroZoo](https://androzoo.uni.lu/access)). Drebin needs an advisor's request ([Drebin](https://drebin.mlsec.org/)).
- **Build environment [ran]:** Docker Hub anonymous-pull rate limit (429); pip unreachable inside `docker build`; GitHub API and pages blocked in this sandbox while release assets downloaded fine.

### Inferences
- Mitigations:
  - Show "what we could not see" (encrypted asset, no strings, dropper permission) as its own verdict line: "Installer for a hidden app: treat as dangerous".
  - Use gated scoring plus a store/sideload question.
  - Keep a known-good signer allowlist for popular legit apps. Not a blocklist: CloudSEK says certificates are throwaway.
  - Centralise masking and defanging in one function, with a test that greps every artefact for the raw token.
  - Pin tool versions and keep them sandboxed.
  - Validate LLM output with template fallback.
  - Parse SMS client-side, and delete cases by default after 7 days.
  - Word claims carefully: "helps you report fast; freezes are decided by police and banks".
  - Pre-pull base images to a local registry or tarball before events (`docker save`) and keep a wheelhouse, because venue Wi-Fi and Docker Hub limits can stall builds.
  - For events banning pre-written code, re-create the scripts at the event from the PRD snippets and keep the look-alike as a declared test fixture.

### Gaps
- No quantified false-negative rate is possible without labelled 2025–26 Indian samples, which a student team cannot legally obtain quickly.
- The legal position of a student team possessing real malware samples in India was not researched (out of scope; avoid it).
