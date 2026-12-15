# DeFy'27 (The DAO Community + BIC, VIT Chennai): playbook

Prepared 15 Dec 2026. Facts come from search summaries of Unstop, defy.daocommunity.in and Devpost. **Two facts found today change the plan and need checking on Unstop right now:** the Round 1 deadline may be **today, 15 Dec 2026, 11:59 pm IST** (the 24 Dec extension seen earlier did not show up today), and Unstop lists **team size 4–6**, which makes our trio ineligible without a fourth member.

Team: 3 students (ML/software x2, hardware builder x1) plus three AI coding agents on a Tailscale mesh (A = orchestrator, integrator and repo owner; B and C = module builders).

---

## Browser check, 15 Dec 2026

Checked on the official pages ([unstop.com](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122), [defy-27.devpost.com](https://defy-27.devpost.com/), [defy.daocommunity.in](https://defy.daocommunity.in/)). Where this block and the sections below disagree, this block wins.

- **Round 1 deadline: 24 Dec 2026, 11:59 PM IST** (extended; Unstop details updated 14 Dec, and defy.daocommunity.in agrees). The 15 Dec date below is superseded.
- Team **4–6** confirmed on Unstop and Devpost. Our trio must add a fourth member. Every member must also sign up at checkin.daocommunity.in.
- Free. Students (UG/PG, any discipline). Generative AI tools explicitly allowed. MLH Code of Conduct.
- Round 1 questions: problem (who, how they cope, why it falls short); solution; track fit; what goes on-chain and what is lost without it; business value. No prototype needed.
- Criteria (no weights): innovation and originality, technical complexity, feasibility, real-world impact, scalability and sustainability.
- Prize: "₹20 Lakh+" is cash **plus** ElevenLabs, Adaption, Crouton Digital and CodeCrafters credits; Devpost lists ₹1L cash. Bounties: Unity (any track), Adaption ($1,000 credits).
- Venue conflict: Unstop says Kasturba Auditorium, Devpost says M.G. Auditorium, VIT Chennai.
- Rule: the Round 2 build must match the Round 1 idea and track.

---

## 1. At a glance

| Item | What we know |
|---|---|
| Format | **Web3-only.** Teams pick a track and define their own problem. |
| Tracks | **DeFi, Public Goods, Open Innovation.** |
| Round 1 | **Online idea submission on Unstop. Deadline: 24 Dec 2026, 11:59 PM IST** (extended; confirmed on Unstop and defy.daocommunity.in, 15 Dec). Registration alone does not count; you must submit. |
| Round 1 criteria | Innovation, technical depth/complexity, feasibility, real-world impact, scalability and sustainability, effective use of Web3. No weights. |
| Shortlist | Top **10 teams per track (30)**; RSVP to confirm. |
| Final | **24 h offline, 9–10 Jan 2027, VIT Chennai.** Top 6 present to a panel. |
| Team size | **4–6 members (Unstop).** Every member must join the team on Unstop. |
| Fee | Free (Unstop, Devpost). |
| Prize | "₹20 Lakh+" on Unstop = cash + sponsor credits (ElevenLabs, Adaption, Crouton Digital, CodeCrafters); Devpost shows ₹1L cash. Cash for winner and runner-up per track. |

**Go/no-go**
- **Only go if (1) a fourth member joins today and (2) Round 1 is still open.** Find a fourth member who can own pitch/design or research (a friend from the same college). If either fails, drop DeFy.
- **Clash:** the final (9–10 Jan) sits inside the Pragyan build window (prototype 17 Jan) and 5 days after KAIROS's online round (4 Jan). zk-Ellai is software-only, so the hardware builder can stay on Pragyan while the others run DeFy.

---

## 2. What wins here

**Judging**
- Round 1 is a written idea doc: it is the whole gate. Judges look for a self-defined problem with a clear "why blockchain".
- The final is "where Web3 meets Business": prototypes plus **investor-ready pitch decks**; the top 6 pitch to a panel.
- Past sponsors suggest the network values **privacy and confidential compute** (Inco) and venture framing (ThinkRoot). A DeFy'26 Public Goods team won with a verification product.

**What the format rewards**
- A one-line "why chain" that a non-crypto judge accepts.
- A working testnet deployment with a block-explorer link and a verifier that actually runs.
- Business model, user, adoption path.
- Privacy/zk depth (fits the 2025–26 Web3 winner pattern).

**What to avoid**
- Speculative tokens, NFT gimmicks, "on-chain = immutable" as the only reason.
- On-chain credit scores, tokenized gold, certificate verification (judges have seen many).
- Overclaiming legal effect (zk proof as court evidence).

---

## 3A. Problem statement 1: zk-Ellai (prove the boat stayed in Indian waters)

Track: Open Innovation (privacy) or Public Goods.

### a) Pitch
Tamil Nadu fishers are arrested for alleged boundary crossings but cannot prove where they fished without revealing their secret fishing grounds. zk-Ellai lets a boat prove with zero knowledge that every signed GPS fix stayed on India's side of the maritime line, while the track itself stays hidden.

### b) Round 1 submission plan (idea doc / deck, 8–10 slides; use the template if provided)

| Slide | Content |
|---|---|
| 1 | Title, track, team, one-line pitch. |
| 2 | Problem: about 425 TN fishermen arrested and 58 boats seized since June 2024 (The News Minute, Siasat); cite one figure only. |
| 3 | The dilemma: proving innocence means revealing fishing grounds. |
| 4 | Solution: signed GNSS beacon fixes → batch Merkle root → Noir circuit proves all fixes in the batch lie on India's side of an IMBL segment (half-plane test) → on-chain verifier on Base Sepolia → shareable proof link with a blurred map. |
| 5 | Why Web3/zk: privacy-preserving proof anyone can verify without trusting the fisher, the boat owner or a government server; public verifier, timestamped commitments. |
| 6 | Architecture and circuit sketch (fixed-point coordinates, cross-product sign check). |
| 7 | Users and adoption: fisher associations and legal-aid groups first; Fisheries Department later. |
| 8 | Feasibility: Noir + Foundry; simplified one-segment geometry; 24 h plan. |
| 9 | Impact, scalability (batch proofs per trip), sustainability (association-funded beacons). |
| 10 | Risks and honesty: evidence support, not legal proof; beacon trust. |

### c) Agent build plan

**Contracts (A, before the final if allowed, else hour 0–1)**

| Module | Interface | Owner |
|---|---|---|
| M1 Circuit spec + test vectors | Coordinates as int (deg × 1e6). Segment `(a, b)`; India side means `cross(b-a, p-a) >= 0`. Batch of N=32 fixes; public inputs: `merkle_root, segment, beacon_pubkey_hash`; private: fixes, signatures | A |
| M2 Noir circuit | `main(fixes[N], root, seg)`: recompute Merkle root (Poseidon) and assert half-plane for each fix; optional in-circuit ECDSA check for small N (else signature checked off-circuit and root signed) | B |
| M3 Prover CLI | `nargo` + `bb` to produce proof; exports Solidity verifier | B |
| M4 Verifier contract | generated `UltraVerifier` + `EllaiRegistry.submit(tripId, root, proof)`, event `TripVerified`; Foundry tests; Base Sepolia deploy | C |
| M5 Simulated signed beacon | generates two tracks near Rameswaram (one stays, one crosses at fix #19), ECDSA-signed per fix | C |
| M6 Web UI | upload trip → generate proof (server side) → submit → verifier result; blurred-map view with only the line and a green/red verdict | A |

**Order:** A writes vectors in plain Python (the oracle). B builds the circuit until Python and Noir agree on all vectors. C builds beacon simulator and verifier contract in parallel. A integrates the UI.

**Test strategy:** Python reference vs Noir on 100 random fixes; boundary cases (point on line, near endpoints); Foundry tests for good and bad proofs; time a full proof on the laptop (target < 60 s for N=32).

**24 h timeline (9–10 Jan)**

| Hours | Work |
|---|---|
| 0–1 | Contracts, vectors, wallets funded, RPC key. |
| 1–6 | B: circuit half-plane + Merkle; C: beacon sim + contract; A: UI shell. |
| 6 | **Integration 1**: prove locally, verify locally. |
| 6–12 | Solidity verifier generated and deployed; UI calls contract. |
| 12 | **Integration 2**: end to end on testnet; first judge visit. |
| 12–18 | Failing-track UX (which fix failed, shown only to the prover), blurred map, pitch deck business slides. |
| 18 | Freeze, backup video. |
| 18–24 | Investor-style pitch rehearsal; README; submit. |

**Humans:** verify IMBL coordinates from the 1974/1976 agreements (public treaty text) and pick one segment; write the business slides; talk to one fisher association contact or legal-aid lawyer if possible; pitch.

**Tailscale:** dev only (A's laptop runs the prover service; B and C hit it by MagicDNS). Not pitched.

### d) Hardware and parts
None required (simulated beacon). Optional prop: the ESP32 + GNSS board from the Pragyan build showing a signed fix, only if it is free that weekend. Testnet ETH from a Base Sepolia faucet.

### e) The demo (4–5 minutes, investor style)

| Time | Beat |
|---|---|
| 0:00–0:30 | "Last year 425 Tamil fishers were arrested. To prove innocence they must reveal their fishing spots." |
| 0:30–1:30 | Trip A: generate proof, submit; explorer shows `TripVerified`; map stays blurred, only the line and a green tick. |
| 1:30–2:30 | Trip B: proof generation fails; the fisher's own app shows fix #19 crossed; nothing is published. |
| 2:30–3:30 | Why zk and why chain; cost per trip (gas on L2). |
| 3:30–4:30 | Business: association subscriptions, legal-aid partners, grants (public goods). |
| 4:30–5:00 | Ask. |

**Memorable moment:** a green verified proof next to a fully blurred map: "you know she was legal; you don't know where she fished."

**Fallback:** pre-generated proofs and a recorded submission; local Anvil chain if the RPC fails.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Who trusts the beacon? | A tamper-resistant signing key in the beacon; in a pilot, a government-registered device key. We prove "signed fixes stayed inside", not that GPS can't be spoofed. |
| Real IMBL has many segments. | We use one segment for the demo; the circuit generalises to a polygon of segments. |
| Will Sri Lankan courts accept it? | Not claimed; it supports diplomatic and legal-aid cases with verifiable evidence. |
| Why not a trusted server? | Fishers don't trust a server that could leak grounds; anyone can verify a proof without seeing data. |
| Proof time on a phone? | Proofs are generated at the harbour on a laptop or server; per trip, not real time. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Noir toolchain/version issues | Pin `nargo`/`bb` versions; test install on all laptops before the event. |
| In-circuit ECDSA too slow | Check signatures off-circuit, sign the root. |
| Coordinates wrong | Human verifies from treaty text; label as approximate. |
| Team size rule | Find fourth member today. |

---

## 3B. Problem statement 2: Thanga-Seettu Proof (proof of liabilities for jewellers' gold schemes)

Track: DeFi (+ Public Goods).

### a) Pitch
Families pay monthly into jewellers' gold savings schemes on paper passbooks, and when a jeweller collapses nobody knew what it owed. Thanga-Seettu Proof has the jeweller publish a daily Merkle-sum commitment of everything it owes savers, so each saver can check her instalments are counted and an auditor-signed reserve figure triggers a warning if liabilities exceed reserves.

### b) Round 1 submission plan

| Slide | Content |
|---|---|
| 1 | Title, DeFi track. |
| 2 | Problem: Trichy's Pranav Jewellers shut after collecting about ₹100 crore; complaints at Chromepet (DT Next); ED raids (Taxscan). |
| 3 | User: the saver paying ₹2,000 a month; the jewellers' association that wants trust. |
| 4 | Solution: Merkle sum tree of liabilities → daily root + total on chain → saver scans passbook QR → wallet-free page verifies inclusion → auditor signs reserves → contract warns when liabilities > reserves. |
| 5 | Why chain: the jeweller cannot show different totals to different savers; history cannot be rewritten. |
| 6 | Architecture; privacy (savers see only their own leaf). |
| 7 | Business: associations, SaaS per jeweller, regulator dashboards. |
| 8 | Feasibility and 24 h plan. |
| 9 | Risks: reserves still need an auditor; opt-in. |

### c) Agent build plan

**Contracts**

| Module | Interface | Owner |
|---|---|---|
| M1 Tree spec + proof format | leaf = `H(saver_id, salt, balance)`, node = `(H(l,r), sum_l+sum_r)`, balances non-negative; proof JSON `{leaf, path[], root, total, date}` | A |
| M2 Merkle-sum tree lib | build tree from ledger CSV; generate proofs; TS for browser verify | B |
| M3 Contracts | `LiabilityRegistry.publish(date, root, total)` (jeweller key); `ReserveOracle.attest(date, reserves, sig)` (auditor key, EIP-712); `isSolvent(date)`; events; Foundry tests | B |
| M4 Saver page | static, wallet-free: scan QR → fetch root from chain via public RPC → verify path → show instalments counted | C |
| M5 Jeweller dashboard | upload ledger, publish daily root, see warning state | C |
| M6 Synthetic ledger + attack scripts | 500 savers, ₹2,000/month for 11 months; attacks: drop savers, reduce balances, negative leaf | A |

**Test strategy:** each attack must be caught (removed saver's proof fails; total mismatch; negative balance rejected); contract tests; browser verify test against the CLI.

**24 h timeline:** hour 0–1 contracts; 1–6 tree lib, contracts, page shell; 6 integration 1 (local chain); 6–12 testnet deploy, QR flow, dashboard; 12 integration 2 + judges; 12–18 attack demo, business slides; 18 freeze and video; 18–24 rehearse and submit.

**Humans:** interview 2–3 scheme savers (family members) for quotes; design a passbook card with QR; check the legal status (jeweller schemes are regulated deposit schemes under company deposit rules; verify) for the risk slide; pitch.

### d) Hardware and parts
None. Printed passbook cards with QR (₹200 at a print shop).

### e) The demo

| Time | Beat |
|---|---|
| 0:00–0:30 | "₹100 crore collected, shutters down, nobody knew." |
| 0:30–1:30 | Saver scans her passbook QR: "7 instalments, ₹14,000, counted in today's commitment" (green). |
| 1:30–2:30 | Jeweller quietly drops 50 savers to look solvent; her next check fails red; total vs reserves warning fires on chain. |
| 2:30–3:30 | Why chain; privacy. |
| 3:30–4:30 | Business model and association rollout. |
| 4:30–5:00 | Ask. |

**Memorable moment:** the saver's phone flipping from green to red the day the jeweller hides her.

**Fallback:** local Anvil chain + recorded video.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Why would a jeweller opt in? | Trust sells schemes; an association badge; regulators may require it after collapses. |
| Reserves can be faked. | Yes, auditor-attested; we make liabilities undeniable, which is the missing half today. |
| Does the tree leak balances? | Siblings reveal subtree sums; mitigation: split balances into random leaves (known technique), stretch goal. |
| Legal? | We hold no money; it is a disclosure tool. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Looks like exchange PoR clone | Lead with the TN saver story and wallet-free QR UX. |
| Opt-in adoption | Pitch to associations and regulators. |
| Regulation wording | Verify scheme rules; avoid "investment". |

---

## 4. Checklists

### Pre-event (today first)
- [ ] **Tonight:** open the Unstop page; confirm deadline and team size. If 4–6 is real, add a fourth member to the Unstop team. Submit zk-Ellai Round 1 **before 11:59 pm IST today** if the deadline is today.
- [ ] Confirm whether a template is required and the file format.
- [ ] Confirm the pre-built code rule for the final. If unclear, prepare specs, test vectors (as documents) and toolchain installs only; agents scaffold at hour 0.
- [ ] Install and pin Noir (`nargo`), Barretenberg (`bb`), Foundry on all three laptops; run a hello-world proof.
- [ ] Wallets, Base Sepolia faucet ETH, RPC provider key.
- [ ] Tailscale: three laptops; ACL; `tailscale netcheck`; hotspot + local git fallback; two phones with data.
- [ ] Verify the IMBL segment coordinates; pick one figure for arrests.
- [ ] RSVP when shortlisted.

### Day of (9 Jan)
- [ ] Chargers, extension board, phones with data.
- [ ] Integrations at hours 6, 12, 18; backup video by hour 18.
- [ ] Investor deck ready by hour 20: problem, solution, why chain, market, model, team, ask.
- [ ] Hardware builder stays on Pragyan unless needed.

---

## 5. Which PS to lead with

**Lead with zk-Ellai.** Highest council score at DeFy (7.4), a TN story that answers "why zk" in one sentence, and a privacy angle that suits the sponsor network. Use the Lite circuit (one IMBL segment, simulated beacon) so it fits 24 h. Keep Thanga-Seettu Proof as the DeFi-track backup; it is simpler to build but closer to existing proof-of-reserves demos.
