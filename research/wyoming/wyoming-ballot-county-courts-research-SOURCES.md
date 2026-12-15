# Wyoming — Ballot, Counties & Trial Courts Research: Sources

**State:** Wyoming · **Generated:** 2026-12-10 · **Election:** Nov 3, 2026 general
**Companion file:** `assets/wyoming-ballot-county-courts-research.json`
**Status:** Preview-branch research only. Nothing in this file has been published.

## Certification status

**CERTIFIED.** The Wyoming State Canvassing Board certified the Nov 3, 2026
general election on **November 10, 2026**. Every vote total in the JSON is from
the Wyoming Secretary of State's **official** summary PDFs:

- Statewide Candidates Official Summary (7 pp.) — Senate, House, Governor,
  Secretary of State, Auditor, Treasurer, Superintendent of Public Instruction
- Statewide Judicial Retentions Official Summary (21 pp.) — all 21 retentions
- Statewide Ballot Proposition Official Summary (1 p.) — Proposition One
- Total ballots cast statewide: **191,713**

Sources for the certification date itself: the SOS 2026 results index page
(which links the State Canvassing Board minutes and certification), SpectrumVote
race pages ("the Wyoming State Canvassing Board's official canvass of Nov 10,
2026"), and The Library Estate ("official results certified by the Wyoming State
Canvassing Board on November 10"). One aggregator (sondagio.com, Dec 5) still
said "not yet certified" — stale/wrong; disregarded.

## What was used (primary sources first)

1. **Wyoming Secretary of State, 2026 Official General Election Results**
   `sos.wyo.gov/Elections/Docs/2026/2026GeneralResults.aspx` — official
   candidate, judicial-retention, and ballot-proposition summaries, plus the
   State Canvassing Board minutes/certification. This is the authority for
   every number in the file.
2. **Wyoming SOS, Initiative and Referendum Summary (revised 11/2026)**
   `sos.wyo.gov/Elections/Docs/IRSum.pdf` — 15% signature rule, two-thirds-county
   distribution, 18-month circulation, 2026 requirement (29,730), Proposition
   One outcome (Yes 80,047 / No 105,209; majority needed 95,857 of 191,713
   ballots), and the history of past initiatives/referendums.
3. **Wyoming SOS, 2026 Judges Standing for Retention** (Sept 9, 2026) —
   the 21-judge retention list; cross-checked against the official summary.
4. **Wyoming SOS, Elections FAQs** (`sos.wyo.gov/FAQS.aspx?root=ELEC`) —
   registration deadline (14 days), same-day registration at the polls,
   absentee window (28 days / 45 military-overseas), party-change rule.
5. **Wyoming SOS, 2024 Offices Up for Election** (revised 4/26/2024) —
   district- and circuit-judge names by district and seat. **Stale-dated
   (April 2024)** — used only where corroborated by a newer source; see
   "Thin / unverified" below.
6. **Wyoming Judicial Branch (wyocourts.gov)** — Supreme Court case-setting
   orders, April Term 2026 (current 5-justice roster); District Court Judges
   Conference minutes (Sept 17, 2025; Dec 11–12, 2025; Apr 24, 2026) for the
   active district-judge attendance lists; Wyoming Judicial Council page for
   sitting circuit judges (Peterson, Deering, LaBuda, Bush, Luhm, Collier,
   Phillips, Brown, Coombs, Forwood).
7. **Wyoming Legislature (wyoleg.gov)** — 2027 General Session convenes
   January 12; LSO 2027 session schedule (tentative); W.S. 28-1-102.
8. **Wyoming statutes** (via Justia / wyoleg.gov): W.S. 5-3-101 and 5-3-102
   (2025) — nine judicial districts, counties per district, number of judges
   (27 total); W.S. 18-1-201 — all 23 county seats; W.S. 22-2-104 — primary
   (first Tuesday after the third Monday in August) and general (Tuesday after
   the first Monday in November); W.S. 22-3-102(a) — 14-day registration close.
9. **U.S. Senate** — Class I list (senate.gov; Barrasso term ends Jan 3,
   2031); barrasso.senate.gov biography (re-elected Nov 2024, 75.11%).
10. **Wikipedia** — 2026 Wyoming elections; 2026 U.S. Senate election in
    Wyoming; 2026 U.S. House election in Wyoming; Wyoming Supreme Court
    (as of Sept 14, 2026); List of counties in Wyoming; Wyoming District
    Courts. Used as a second source for totals already in the SOS summaries,
    and as the source for Supreme Court term-end years (see thin item).
11. **Ballotpedia** — Wyoming state executive official elections, 2026
    (confirms winners and approximate shares).
12. **WyoVote** — Nov 11, 2026 (certified results set the calendar; officers
    take office Jan 4, 2027); Nov 30, 2026 (2027 session calendar, convenes
    Jan 12 at noon; Day 38 / March 10 tentative last day).
13. **Wyoming Tribune Eagle / Wyoming USA Wire / The State Page (Nov 4, 2026)**
    — election-night reporting confirming the statewide sweep, Harshman as
    superintendent, Gray winning the House seat, Proposition One rejected.
14. **AARP, State Ballot Issues (2026)** — Proposition One "rejected by 57 to
    43 percent" (matches 56.79% / 43.21% of votes on the measure).
15. **Crook County Clerk of District Court FAQ; Campbell County and Crook
    County court pages (wyomingcourt.us)** — Sixth Judicial District four-judge
    roster (Castano, Causey, Healy, McGrady).
16. **Puzzle Group county court pages (reviewed Nov 27–29, 2026)** — First
    District judges (Rogers, Cooley, Hibben; Klaassen takes the bench Jan 4,
    2027), Third District Lincoln County (Bluemel), Ninth District Teton
    County (Owens, Weisman).
17. **Sheridan County elected-officials list (May 26, 2026)** — Circuit Judge
    Sheryl Smith Bunting (Fourth District); Chancery Court "4 year term" note.
18. **The Culper Network; ElectBase; isittimeforthe.com; PollCheck** — 2028
    calendar dates computed from statute (primary Aug 22, 2028; general
    Nov 7, 2028; registration closes Aug 8 / Oct 24, 2028; absentee begins
    Oct 10, 2028).
19. **Wyoming Judicial Branch Facebook post, Nov 4, 2026** — "Wyoming voters
    retained all Wyoming judges and justices who stood for retention."

## Ballot-measure outcome

One measure only: **Proposed Initiative Proposition Number One** (citizen
initiative, 50% homeowner property-tax exemption) — **FAILED**. Yes 80,047
(43.21% of votes on the measure) / No 105,209 (56.79%). It needed a majority
of ALL ballots cast (95,857 of 191,713) and fell 15,810 votes short. **No
constitutional amendment was on the 2026 ballot.**

## Thin, unverified, or conflicting — do not publish without resolving

1. **Bridget Hill's term-end year.** Wikipedia's Sept 2026 Supreme Court table
   lists her term ending 2029, which is inconsistent with a fresh 8-year term
   following the Nov 2026 retention. The JSON flags it UNVERIFIED. Check the
   Judicial Branch or SOS before publishing. (Jarosh's 2035 and Fenn's 2033
   are consistent with their retention cycles; Boomgaarden/Gray 2029 fits
   their 2028 retention.)
2. **First District — Mark Klaassen.** Gov. Gordon appointed Klaassen to the
   First District; he takes the bench Jan 4, 2027. The district already lists
   four judges (the statutory number), so one sitting judge must be departing.
   Which seat he fills is unverified. Do not list five First District judges.
3. **Third District — Joseph B. Bluemel's seat letter** (presumably Judge A)
   is unverified.
4. **Full Circuit Court roster is THIN.** The 10 circuit judges retained in
   2026 are solid (SOS official summary). Additional names (Williams, Lee,
   Stipe, Greer, Corpening, Darrah, Bartlett, Christensen, Taheri, Stebner,
   Cundiff) come from the SOS April 2024 offices list and may be stale
   (retirements, moves to district court — e.g., Hibben and Castano both moved
   from circuit to district court). Needs a Judicial Branch directory check
   before the roster is presented as complete.
5. **Paul S. Phillips discrepancy.** The SOS Campbell County sample-ballot tool
   showed a 2026 retention question for Sixth District Circuit Judge Paul S.
   Phillips, but Phillips appears in NEITHER the SOS "Judges Standing for
   Retention" list NOR the 21-page official judicial-retention summary. The
   file treats this as a sample-ballot-tool discrepancy, not a 22nd retention.
   Needs an SOS check. (Phillips is a current Sixth District circuit judge
   in Gillette per the Judicial Council page.)
6. **Chancery Court term length.** A Sheridan County document says 4 years;
   not confirmed against statute.
7. **Referendum county-distribution rule.** Whether the two-thirds-county
   signature distribution applies to referendum petitions as it does to
   initiatives was not confirmed in the sources checked.
8. **2028 state Senate seats.** 16 even-numbered-district seats inferred from
   the SOS 2020 offices list (even districts on the presidential-year ballot);
   verify against the SOS 2028 offices list when published.
9. **2027 session convening time.** Date (Tue Jan 12, 2027) is confirmed by
   wyoleg.gov, LSO, ACLU-WY, Farm Bureau. Time is not: wyoleg.gov calendar
   says 2:00 p.m., the LSO schedule says noon, WyoVote reported both.
10. **2028 primary date — Aug 22, not Aug 15.** Computed from W.S.
    22-2-104(b) (first Tuesday after the third Monday in August; third Monday
    is Aug 21, 2028) and confirmed by 4+ sources. Two secondary sources (Teton
    County Democrats; electioninformationhub.org) list Aug 15, 2028 — wrong
    under the statute. Use Aug 22.
11. **Spelling traps caught during research.** The Democratic superintendent
    candidate is **Ana Cordova** (SOS official summary); several press reports
    wrote "Cardova" — wrong. Early/unofficial vote totals in press reports
    (e.g., Harshman 136,744; Cordova 38,969; Meier 155,009) differ slightly
    from the certified SOS totals used here (136,763; 45,322; 155,028) — the
    SOS certified totals govern.
12. **False claim rejected.** A fortis.news article claimed Wyoming approved a
    citizen-only-voting constitutional amendment in Nov 2026. The SOS official
    ballot-proposition summary lists only Proposition One, and the SOS-published
    constitution text confirms no amendment was on the 2026 ballot. Treated
    as false; do not repeat.

## What was NOT researched (out of scope for this file)

- **Wyoming State Legislature roster** (60 House / 31 Senate seats) — not
  part of this assignment; not included. (Note for the page builder: Wyoming
  has a 31-seat Senate, not 30.)
- **County-to-legislative-district mapping** — deliberately omitted; no
  official source stating it was found, and districts cross county lines.
- **Federal courts** — out of scope; the national 188-judge roster is
  separate. Wyoming's federal district (District of Wyoming, 10th Circuit)
  is not covered here.
- **2027 local/special-district elections** — none scheduled statewide in
  2027 except possible May town elections and special districts; not
  researched in detail.

## Fix pass Dec 14, 2026 (QA ca-wy report, Wyoming section)
- Signature distribution corrected to Wyo. Const. art. 3, §52(c) text (sos.wyo.gov/Forms/Publications/WYConstitution.pdf; sos.wyo.gov/Elections/Docs/Initiative_Process.pdf): 15% statewide AND 15% in each of at least 16 of 23 counties; same rule for referendum.
- Chancery term: 6 years, W.S. 5-13-106 (wyoleg.gov SF0104 enrolled act; Justia 2025 statutes).
- Circuit bench re-verified Dec 14, 2026: Judicial Council page (wyocourts.gov/committees-and-boards/wyoming-judicial-council/), 2026 State of the Judiciary address (wyocourts.gov/app/uploads/2026/02/2026-WY-State-of-the-Judiciary-Address.pdf), Governor appointment releases (govdelivery WYGOV / wyocourts.gov news): Lee ret. 12/20/2024→Forwood; Cundiff ret.→Bunting 1/2/2024; Christensen ret. 3/5/2025→Sweet; Bartlett ret. 2025→Steward; Corpening ret. 1/26/2026→Deering; Greer ret. 8/21/2026→Peterson; Bunting resigned eff. 9/16/2026→Kisling (Sept 2026); Jones resigned 3/7/2026→Stout 3/31/2026; Phillips retires 1/3/2027→Finkey 1/4/2027 (explains sample-ballot vs SOS summary discrepancy: retiring, not retained). Darrah current Park Co. circuit judge per Nov 23, 2026 JNC district-court finalist reporting.
- District bench: Lavery retired Apr 18, 2026→Clark Stith; Froelicher resigns Jan 3, 2027→Mark Klaassen Jan 4, 2027 (governor.wyo.gov 10/30/2026).
- Hill retained for regular 8-year term per official ballot wording; term ends 2035.
- Signed canvass: official minutes/certification PDF exists at sos.wyo.gov/Elections/Docs/2026/Results/General/2026_General_State_Canvassing_Board_Minutes.pdf (certified Nov 10, 2026, corroborated by SOS homepage); text extraction returned no readable text Dec 14 — signed page still NOT visually confirmed. Publish gate remains.
- Allan decision pending: whether the verified-but-incomplete circuit list + separated retired-names box may publish, or hold circuit names until complete bench roster verified.
- Dec 14, 2026 (Allan approval ~21:28 PST): publish verified circuit names on preview branch with unmistakable incomplete-roster labeling: 10 retained + 14 other verified (12 re-verified current + 2 newly verified, Stout & Kisling); 7 retired/resigned names in separated checked-and-removed box. Labeling strengthened Dec 14 evening (INCOMPLETE ROSTER notice above both tables + counts).
- Signed canvass CONFIRMED Dec 14, 2026 evening: downloaded official PDF sos.wyo.gov/Elections/Docs/2026/Results/General/2026_General_State_Canvassing_Board_Minutes.pdf (6 pp., sha256 recorded in commit), rendered pages; p.6 "CERTIFICATION BY STATE CANVASSING BOARD, General Election - November 3rd, 2026" visually confirmed signed by Chuck Gray (Chairman/SOS), Mark Gordon (Governor), Kristi Racines (Auditor), Curtis E. Meier, Jr. (Treasurer), Great Seal affixed, dated 10th day of November. Publish gate cleared. Names spot-rechecked same evening on wyocourts.gov Judicial Council page (Collier, Phillips, Luhm, Peterson, Bush, LaBuda, Deering, Stebner) and official court pages (Kisling Sheridan/Johnson, Stout Sweetwater).
