# California 2026 Ballot-Guide Research — Sources

Research date: **December 10, 2026**. Researcher: ballot/county researcher, Team California (VoterLens every-state build).

## ⚠️ CERTIFICATION STATUS — READ FIRST

**The certified Statement of Vote for the November 3, 2026 California general election does not exist yet as of this research date.**

- County elections officials had to complete their final official canvass by **December 3, 2026**.
- The Secretary of State certifies the results on **December 11, 2026** (Cal. Elec. Code § 15501 — no later than the 38th day after the election).
- **Every vote figure in `california-2026-ballot-research.json` is therefore SEMI-OFFICIAL** (Secretary of State semi-official count and/or Associated Press calls, as of the date shown per item). Nothing in that file may be published as certified.
- **Required follow-up:** on or after December 11, 2026, re-verify every figure against the certified Statement of Vote at https://www.sos.ca.gov/elections/prior-elections/statewide-election-results (Statement of Vote archive) and flip `certification.status` to `CERTIFIED`.

## 1. Certification schedule

| Source | URL | Accessed |
|---|---|---|
| California Secretary of State — General Election, November 3, 2026 | https://www.sos.ca.gov/elections/upcoming-elections/general-election-november-3-2026 | 2026-12-10 |
| FactsDesk — Election Results Certified: State Dates Into December 2026 (confirms Dec 11 CA date) | https://factsdesk.com/politics/when-are-election-results-certified/ | 2026-12-10 |
| TrackaVote — Election certification deadlines and status by state | https://trackavote.com/elections/certification | 2026-12-10 |

## 2. Statewide contests

| Source | URL | Accessed | Covers |
|---|---|---|---|
| Associated Press — California governor results (AP Elections interactives) | https://interactives.apelections.org/election-results/customers/layouts/organization-layouts/draft/58669/38253.html | 2026-12-10 | Governor: Becerra 8,746,865 (65.7%) vs Hilton 4,574,419 (34.3%), updated Dec 7, 2026 |
| Associated Press via Inksight — California Election Results 2026 | https://inksight.us/california-election-results-2026/ | 2026-12-10 | Lt Gov, SoS, AG, Treasurer, Controller, Insurance Commissioner, SPI — as of Nov 27, 2026, 99% counted, AP called |
| Sheehy Strategy Group — November 3rd California State Election Results (Final Report, updated Nov 18, 2026) | https://www.sheehystrategygroup.com/news/2026/11/4/november-3rd-california-state-election-results | 2026-12-10 | Cross-check on all statewide offices + BOE |
| GSM Global News — California 2026 Election Results, the Full List | https://gsmglobalnews.com/article/d20261104-caelex1.html | 2026-12-10 | SOS semi-official count as of Nov 9, 2026; Supreme Court retention figures |
| KP Public Affairs — 2026 California Election Overview | https://www.kppublicaffairs.com/kpinsights/2026-california-election-overview | 2026-12-10 | Cross-check; notes Nov 9 precinct reports and Dec 11 certification |
| Wikipedia — 2026 California gubernatorial election | https://en.wikipedia.org/wiki/2026_California_gubernatorial_election | 2026-12-10 | Governor figures match AP |
| Wikipedia — 2026 California State Board of Equalization election | https://en.wikipedia.org/wiki/2026_California_State_Board_of_Equalization_election | 2026-12-10 | BOE Districts 1–4 with vote totals (crawled Dec 4, 2026; figures sourced to SOS) |
| Vote Smart — 2026 California Statewide General Election Candidates | https://justfacts.votesmart.org/election/2026/S/CA/2026-statewide?stageId=G&status=11 | 2026-12-10 | Winner cross-check (all statewide + BOE) |

**Known discrepancy flagged:** BOE District 3 — the Wikipedia results table misprints Gipson's share as 55.61%; the infobox (56.61%) is correct by arithmetic (1,462,585 / 2,583,815) and matches Sheehy (56.6%). The JSON uses 56.61% and notes the typo.

## 3. U.S. House (52 seats)

| Source | URL | Accessed | Covers |
|---|---|---|---|
| Wikipedia — 2026 United States House of Representatives elections in California | https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections_in_California | 2026-12-10 | Winners + parties, all 52 districts (crawled Dec 8, 2026; results sourced to AP, Nov 10, 2026) |
| Poliwave — California U.S. House Election Results 2026 | https://www.poliwave.com/us/live/midterms-2026/california/house | 2026-12-10 | Vote shares + votes, districts 1–30 (SOS-sourced; last change Dec 3, 2026) |
| Call the Map — California election results 2026 | https://www.callthemap.com/results/states/california | 2026-12-10 | Margins in points, districts 31–52; Props 1–5 fresher yes% (count as of Dec 9, 2026) |
| JoinCalifornia — November 3, 2026 election | https://www.joincalifornia.com/election/2026-11-03 | 2026-12-10 | Winner cross-check |

**Party breakdown (verified): 48 Democratic, 4 Republican.** First election under the Proposition 50 map (approved in the Nov 4, 2025 special election).

**Unverified in this pass:** winner vote share for districts 4, 7, 11, 12, 14, 29 (same-party top-two runoffs — share not published by the sources used) and 31–52 (only margins recorded); margins for same-party districts 34, 37, 40. See `districts_with_unverified_vote_share` and `districts_with_unverified_margin` in the JSON. Re-verify from the certified Statement of Vote after Dec 11, 2026.

## 4. Statewide propositions (14)

| Source | URL | Accessed | Covers |
|---|---|---|---|
| California Secretary of State — Qualified Statewide Ballot Measures | https://www.sos.ca.gov/elections/ballot-measures/qualified-ballot-measures | 2026-12-10 | Official titles and measure types for all 14 |
| Legislative Analyst's Office — Proposition Analysis | https://lao.ca.gov/ballotanalysis/propositions | 2026-12-10 | Official titles/types cross-check |
| Call the Map — California election results 2026 | https://www.callthemap.com/results/states/california | 2026-12-10 | Yes% for Props 1–5 as of Dec 9, 2026 |
| Cooperative of American Physicians — 2026 Post Election Briefing (Nov 10, 2026) | https://cdn.fs.pathlms.com/a3YTyTvtQi8gTwkySgZK | 2026-12-10 | Yes% for all 14 props, SOS semi-official as of Nov 9, 2026 |
| GSM Global News — California 2026 Election Results, the Full List | https://gsmglobalnews.com/article/d20261104-caelex1.html | 2026-12-10 | Cross-check (Prop 1 61.0% yes; Prop 40 47.2% yes / 52.8% no) |

**Result: 7 passed (1, 2, 3, 5, 37, 38, 42), 7 failed (4, 39, 40, 41, 43, 44, 45).** Thin item: **Proposition 4** (public campaign financing) failed by only ~0.4–0.6 points (49.7–49.8% yes) — re-verify first after certification. Note: ACA 13 was removed from this ballot on June 25, 2026 (per SOS qualified-measures page).

## 5. Counties (58) — seats, courts, registrars

| Source | URL | Accessed | Covers |
|---|---|---|---|
| California Government Code §§ 23601–23658 (via Justia) | https://law.justia.com/codes/california/2010/gov/23600-23658.html | 2026-12-10 | County seat for every county, fixed by law |
| Wikipedia — List of counties in California | https://en.wikipedia.org/wiki/List_of_counties_in_California | 2026-12-10 | County-seat cross-check |
| Judicial Branch of California — Find Your Court | https://courts.ca.gov/find-your-court | 2026-12-10 | One Superior Court per county, all 58 listed |
| Pfeiffer Law — California Superior Courts directory | https://www.pfeifferlaw.com/resources/legal-resources/california-courts/california-superior-courts | 2026-12-10 | Superior Court names + websites (48 of 58 verified) |
| Community Property AI — California superior court directory | https://communityproperty.ai/california-courts/ | 2026-12-10 | Court names/websites cross-check (sourced from Judicial Branch) |
| California Secretary of State — County Elections Offices | https://www.sos.ca.gov/elections/voting-resources/county-elections-offices | 2026-12-10 | Registrar/elections office URL + officeholder for all 58 counties (directory revised 3/11/2026) |

**Unverified in this pass:** Superior Court website URLs for 10 counties — Mariposa, Mendocino, Merced, Santa Barbara, Santa Clara, Santa Cruz, Shasta, Sierra, Yolo, Yuba. These are `null` with `"website_verified": false` in `california-counties.json`. Verify via https://courts.ca.gov/find-your-court before publishing; do not guess the URLs.

## 6. Initiative and referendum process (California referendum page)

| Source | URL | Accessed | Covers |
|---|---|---|---|
| California Constitution, Article II, §§ 8, 9, 10 (official text) | https://law.onecle.com/california/constitution/article-2.html | 2026-12-10 | Initiative 5%/8%, referendum 5% within 90 days, 131-day / 31-day ballot timing, single-subject rule, effective date |
| California Secretary of State — Initiative and Referendum Qualification Requirements (PDF) | https://elections.cdn.sos.ca.gov/statewide-elections/2024-primary/section-01-general-info.pdf | 2026-12-10 | Current-cycle signature counts: 546,651 (5%) / 874,641 (8%) on the 2022 baseline of 10,933,018 votes for Governor |
| California Secretary of State — Voter Information Guide: What is an initiative? / What is a referendum? | https://vigarchive.sos.ca.gov/2008/feb/voter-info/initiative.html | 2026-12-10 | Plain-language process summary (note: its 150-day circulation figure is outdated — current law is 180 days) |
| Legislative Analyst's Office — Ballot Analysis: The Overall Process | https://lao.ca.gov/ballotanalysis | 2026-12-10 | 180-day circulation, $2,000 AG filing fee, 30-day comment period, 50-day fiscal estimate, 15-day title/summary, 131-day qualification deadline |
| California Secretary of State — How to Qualify an Initiative | https://www.sos.ca.gov/elections/ballot-measures/how-qualify-initiative | 2026-12-10 | SOS initiative process page (cited; figures taken from the SOS qualification PDF and LAO) |
| California Secretary of State — Referendum | https://www.sos.ca.gov/elections/ballot-measures/referendum | 2026-12-10 | SOS referendum page (cited; figures taken from Art. II § 9 and the SOS qualification PDF) |

**California vs. Oregon — do not mix:** California initiative statute 5% / constitutional amendment 8% / referendum 5% of the last gubernatorial vote; Oregon uses 6% / 8% / 4%. California initiative circulation is 180 days from the official summary date; referendum is 90 days from enactment covering the whole process. New California thresholds based on the 2026 gubernatorial vote will be published by the SOS only after Dec 11, 2026 certification — do not compute them from semi-official totals.

## Files delivered (working tree only, NOT committed)

- `assets/california-2026-ballot-research.json` — statewide contests (12), U.S. House (52), propositions (14), Supreme Court retention (bonus), initiative/referendum process, sources.
- `assets/california-counties.json` — all 58 counties: seat, Superior Court name (+ website where verified), elections official, registrar/elections URL.
- `assets/california-2026-ballot-research-SOURCES.md` — this file.
