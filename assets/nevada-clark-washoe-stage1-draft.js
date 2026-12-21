// Nevada — Clark County and Washoe County — STAGE 1 DRAFT (UNPUBLISHED — DO NOT DEPLOY)
// Nov 3, 2026 general election. County-level races ONLY for Nevada's two
// largest counties. Statewide, state-legislative, city, school-board, regent,
// and township races are NOT duplicated here (the statewide section already
// exists in assets/ballot-expansion.js; Las Vegas / Reno city guides exist
// externally). Format matches assets/ballot-expansion.js (group / office /
// does / candidates: name, party, status, bio). To integrate: append these
// race entries to the Nevada section's races array — do NOT overwrite
// existing races. A voter sees only the commission district covering their
// address, and only the court departments on their own ballot where a
// department is district-wide it is listed once here.
//
// DATE: Oct 28, 2026. UNPUBLISHED DRAFT — DO NOT DEPLOY.
//
// SOURCES USED (accessed Oct 28, 2026):
// - Clark County Election Department — Fall 2026 Newsletter, "All Contests
//   and Candidates in the 2026 General Election" (official general-election
//   list, in ballot order):
//   https://www.clarkcountynv.gov/assets/documents/government/elections/newsletters/cced-newsletter-fall2026.pdf
//   (County partisan list p.6: Commission E, F, G; District Attorney;
//   Assessor; Clerk; Recorder; Treasurer; Public Administrator. District
//   Court Departments 1-32 and Family Division Departments A-Z, pp.6-9.
//   NO Sheriff, NO general-list Justice of the Peace / Constable appears
//   in this Fall general list — see Gap List.)
// - Clark County Election Department — Contests and Candidates in the 2026
//   Elections (pre-primary master list, June 24, 2026):
//   https://www.clarkcountynv.gov/adobe/assets/urn%3Aaaid%3Aaem%3Afe5dbe41-e2b2-402e-a651-cbe5e6ea53bc/original/as/Contests-Candidates-All-26.pdf
//   (Used only to explain the Simmons / Baron discrepancy: both are marked
//   "General*" = appear in the general election ONLY if petition
//   requirements are met. They do NOT appear in the Fall general list.)
// - The Ballot Brief, Clark County 2026 candidates & sample ballot
//   (independent cross-check of Clark partisan slates):
//   https://theballotbrief.com/state/nevada/clark-county
//   (Assessor and Recorder described as open seats; Clerk Goya described
//   as incumbent seeking a fourth term.)
// - Nevada Current (Oct 9, 2026), Clark Commission District F race
//   (via Nevada News & Views republication):
//   https://nevadanewsandviews.com/veteran-public-official-running-as-nonpartisan-shakes-up-clark-county-commission-race/
//   (Districts E, F, G are the three commission seats up in 2026;
//   Segerblom and Gibson described as incumbents expected to retain.)
// - Center Square, "Clark County Commissioner Justin Jones' seat becomes
//   open": https://nutfieldnews.net/clark-county-commissioner-justin-jones-seat-becomes-open/
//   (Jones, District F, announced he will not seek reelection in 2026 —
//   District F is an open seat.)
// - Ballotpedia, Government of Clark County, Nevada:
//   https://ballotpedia.org/Government_of_Clark_County,_Nevada
//   (Assessor Briana Johnson 2019, Clerk Lynn Goya 2015, DA Steven Wolfson
//   2012, Public Administrator Rita Reid Jan 2023, Recorder Debbie Conway
//   2014, Sheriff Kevin McMahill Jan 2023, Treasurer J. Ken Diaz Jan 2023
//   — used ONLY for incumbent dating; the 2026 ballot names come from the
//   official Fall list above, which supersedes this older roster.)
// - GoodParty, Clark County Treasurer page:
//   https://Goodparty.org/elections/nv/clark-county/position/county-treasurer-finance-officer
//   (Diaz current term 2023 to 2026 — supports Diaz as incumbent.)
// - Washoe County Registrar of Voters — 2026 General Election page
//   (official):
//   https://www.washoecounty.gov/voters/information/index.php
//   (Election Day Nov 3, 2026; notice that Lance White, District Court
//   Judge Department 13 Family Court, has died and his name will remain
//   on the Nov 3 ballot. The page's County Partisan / District Nonpartisan
//   tables are accordions whose contents did not render in text extraction
//   in this run — see Gap List. Washoe county races below are therefore
//   sourced to the independent cross-checks below PLUS the statute rule
//   in NRS 293.260, and MUST be confirmed against a Washoe sample ballot
//   before any publish.)
// - The Decent Ballot, Washoe County NV Elections 2026:
//   https://decentballot.com/washoe-county-nv/
//   (Nov 3 ballot: Commission D2 Rodriguez/Killoran, D3 Garcia/Regas,
//   D5 Wadsworth/Pierce/Lee, Clerk McDowell/Meyer, Public Administrator
//   Jorgensen/Klitzke; DA Duncan "unopposed in November"; Assessor
//   Sarman, Recorder Work, Treasurer Taylor as "unopposed county races";
//   Second Judicial District Court: 2 contested seats — Dept 1
//   Dreiling/Gorman and Dept 13 Family Court Morey/White — plus 14 other
//   judges running unopposed; Sheriff Balaam "was the only candidate who
//   filed and is not on the November ballot.")
// - Reno Gazette Journal, Washoe County candidate guides (Oct 2026):
//   https://www.rgj.com/story/news/politics/elections/2026/10/12/2026-midterm-election-guide-to-candidates-on-reno-sparks-ballot/92177449007/
//   (Washoe partisan offices: Commission D2, D3, D5; Clerk Meyer/McDowell;
//   Public Administrator Klitzke incumbent vs Jorgensen; District Court
//   Dept 1 Dreiling/Gorman replacing retiring Judge Kathleen Drakulich;
//   Dept 13 Morey already serving after appointment, White deceased.)
//   https://www.rgj.com/story/news/politics/elections/2026/10/09/derek-dreiling-joe-gorman-vie-for-washoe-district-judge-seat-election-2026-midterm/91906325007/
//   (Dept 1 open seat; Dreiling senior justice of the peace and family
//   court commissioner, Gorman probate commissioner.)
//   https://www.rgj.com/story/news/politics/elections/2026/03/13/nevada-candidates-set-see-who-will-appear-on-washoe-county-ballots/89146692007/
//   (Filing list: Assessor Sarman incumbent unopposed; Recorder Work
//   incumbent unopposed; Sheriff Balaam incumbent unopposed; Treasurer
//   Taylor incumbent unopposed; DA Hicks vs Duncan in Republican primary;
//   Clerk Galassini incumbent vs Meyer in Republican primary.)
// - Ballotpedia candidate pages (independent check):
//   https://ballotpedia.org/Troy_Regas (D3: Garcia incumbent vs Regas,
//   general election Nov 3, 2026)
//   https://ballotpedia.org/Sean_McDowell (Clerk: McDowell vs Meyer,
//   general election Nov 3, 2026)
//   https://ballotpedia.org/Randall_Forman (Clark Family Dept S: Brewer
//   vs Forman, general election Nov 3, 2026 — confirms Clark family
//   departments are general-election contests, not retentions.)
// - NRS 293.260 (declaration of nominees):
//   https://law.justia.com/codes/nevada/chapter-293/statute-293-260/
//   (Partisan offices and district-court judges with no more candidates
//   than seats skip the primary and ARE placed on the general ballot —
//   this is why single-candidate partisan races such as Clark DA Wolfson
//   and Washoe DA/Assessor/Recorder/Treasurer still appear on the Nov 3
//   ballot. Nonpartisan offices other than judges, by contrast, are
//   decided at the primary if a candidate receives a vote and do NOT
//   appear on the general ballot — this is why Clark Sheriff McMahill and
//   Washoe Sheriff Balaam, each the only filer, are NOT on Nov 3.)
// - Mike's Reno Report, "Why Are Washoe County Judicial Races
//   Uncontested?": https://mikesrenoreport.substack.com/p/why-are-washoe-county-judicial-races
//   (Unopposed Washoe judges: Dept 3 Riggs, 4 Steinheimer, 6 Jones,
//   7 Walker, 8 Breslow, 9 Freeman, 10 Sigurdson, 15 Hardy; Family
//   Dept 2 Grossman, 5 Riley, 11 Dollinger, 12 Unsworth, 13 Morey,
//   14 Schreinert, 16 Banales. Contested: Dept 1, Reno Municipal Court
//   only — municipal court is a city race and is excluded here.)
//
// VERIFIED AS ON THE NOV 3, 2026 BALLOT (from the official Clark Fall
// general list, unless noted):
// - Clark County (9 partisan races): Commission Districts E, F, G;
//   District Attorney; Assessor; Clerk; Recorder; Treasurer; Public
//   Administrator. Commission Districts A, B, C, D are NOT up in 2026.
// - Clark County courts (58 races): Eighth Judicial District Court
//   Departments 1-32 and Family Division Departments A-Z, exactly as in
//   the official Fall list. These are ELECTIONS, not retention votes:
//   Nevada district-court judges are elected (contested or unopposed),
//   so no "Shall Judge X be retained in office?" wording applies to any
//   entry in this file. The same applies to Washoe's Second Judicial
//   District Court.
// - Washoe County (9 partisan races, via Decent Ballot + RGJ + Ballotpedia
//   cross-checks; official Washoe general-contests table did not render
//   in extraction — sample-ballot confirmation still required before
//   publish): Commission Districts 2, 3, 5; Clerk; Public Administrator;
//   District Attorney (Duncan, unopposed); Assessor (Sarman, unopposed);
//   Recorder (Work, unopposed); Treasurer (Taylor, unopposed).
//   Commission Districts 1 and 4 are NOT up in 2026.
// - Washoe County courts (16 races): Second Judicial District Court
//   Departments 1, 3, 4, 6, 7, 8, 9, 10, 15 and Family Division
//   Departments 2, 5, 11, 12, 13, 14, 16. Only Dept 1 and Family Dept 13
//   are contested; the other 14 are unopposed.
//
// GAP LIST — READ BEFORE USE (these are NOT in this draft, or are
// flagged as needing a final check):
// - Clark Commission District E, Clayton "Clay" Simmons (Nevada Green
//   Party), and District F, Brian Baron (No Political Party): listed by
//   The Ballot Brief and in the county's pre-primary master list marked
//   "General*" (general ballot ONLY if petition requirements are met).
//   NEITHER appears in the official Fall general-election list, and a
//   District F news report lists only Kasama, Yan, and Harris. Both are
//   EXCLUDED here on the strength of the Fall list, but a printed Clark
//   sample ballot must confirm the exclusion before publish.
// - Clark Sheriff Kevin McMahill: NOT on the Nov 3 ballot. He was the
//   only filer (nonpartisan) and, under NRS 293.260, was decided at the
//   primary. Do NOT carry him into a 2026 general guide as a ballot race.
// - Washoe Sheriff Darin Balaam: NOT on the Nov 3 ballot, same reason
//   (only filer, nonpartisan). Do NOT carry him forward.
// - Washoe District Attorney Wes Duncan, Assessor Chris Sarman, Recorder
//   Kalie Work, Treasurer Justin Taylor: INCLUDED as unopposed Nov 3
//   races on the basis of Decent Ballot ("unopposed in November" /
//   "no contest"), RGJ filing coverage, Wikipedia's "expected to win
//   the General Election in November" for Duncan, and NRS 293.260(3)(a)
//   (partisan single-candidate names go on the general ballot). The
//   Washoe Registrar's official general-contests page did NOT render its
//   County Partisan table in text extraction, so this is the weakest
//   verification in the file — confirm all four against a Washoe sample
//   ballot before publish. If the sample ballot omits any of them, delete
//   that entry; do not assume the Decent Ballot wording settles it.
// - Washoe Clerk: Jan Galassini was listed as the incumbent clerk in
//   March filing coverage, but Ballotpedia and RGJ's general-election
//   pairing is McDowell vs Meyer with no incumbent. No incumbent marker
//   is used for Clerk here; do not restore Galassini without a source
//   showing she is on the Nov ballot.
// - Clark incumbent markers: used ONLY where a source in this run states
//   it — Segerblom (E), Gibson (G), Wolfson (DA), Goya (Clerk), Diaz
//   (Treasurer). Assessor and Recorder are described as open seats by
//   The Ballot Brief; Public Administrator has no incumbent marker
//   because the prior holder (Rita Reid, per Ballotpedia's older roster)
//   is not on the 2026 ballot. Commission F is an open seat (Jones not
//   seeking reelection). Incumbent status for individual Clark district
//   judges was NOT verified in this run and is therefore omitted for all
//   58 Clark court entries; likewise for Washoe unopposed judges except
//   Morey (appointed incumbent, RGJ). Do not add judge incumbency from
//   campaign material without a fresh check.
// - Clark District Court Department 13 and 24: the Fall list names Adam
//   Ganz (Dept 13) and Colleen Brown (Dept 24), which differ from an
//   older Judicial Candidate Guide roster (Mark Denton, Erika Ballou).
//   The Fall list governs here; the guide is presumably pre-retirement.
// - Township offices (Justices of the Peace, Constables) are NOT
//   countywide and are omitted: Clark's Fall list shows only Henderson
//   Township Justice of the Peace Department 4 (Allmon vs Cory) and
//   Constables for Laughlin and North Las Vegas townships; Washoe
//   Justice of the Peace departments are likewise township-specific. A
//   voter sees only their own township. Do not present any JP/constable
//   race as countywide.
// - School boards are NOT county offices and are omitted per task
//   instruction, even though they appear on the same ballot: Clark
//   County School District Trustees D, F, G; Washoe County School
//   District Trustee District F (at-large, Harvey vs Westlake). When in
//   doubt they were omitted, as instructed.
// - Board of Regents (Clark: Districts 2, 3, 5, 8; Washoe: District 10),
//   city races (Las Vegas, Henderson, North Las Vegas, Boulder City,
//   Mesquite, Reno, Sparks), and ballot measures (including Washoe
//   County Advisory Question 1 on an electric/hybrid vehicle road-use
//   fee) are out of scope for this county-offices file and are omitted.
// - Candidate order was NOT verified against the official ballot.
// - "None of These Candidates" appears on Nevada partisan races but is
//   not listed per race here, matching the statewide section's caveat.
// - Clark District Court Department 22 ballot name is "Johnson, Susan"
//   in the Fall list; an older guide gives "Susan Holland Johnson". The
//   Fall ballot name is used.
const nevadaClarkWashoeStage1Draft = [
  {group:"Clark County",office:"County Commission — District E — 4-year term",does:"Sets county policy, adopts the county budget, and governs land use, roads, and county services, including for unincorporated Clark County.",candidates:[
    {name:"Richard \"Tick\" Segerblom",party:"Democrat",status:"Incumbent",bio:"County commissioner since 2019."},
    {name:"Manny Kess",party:"Republican",bio:""}
  ]},
  {group:"Clark County",office:"County Commission — District F — 4-year term",does:"Sets county policy, adopts the county budget, and governs land use, roads, and county services, including for unincorporated Clark County. Open seat — Commissioner Justin Jones is not seeking reelection.",candidates:[
    {name:"Minja Yan",party:"Democrat",bio:""},
    {name:"Heidi Kasama",party:"Republican",bio:""},
    {name:"Becky Harris",party:"No Political Party",bio:""}
  ]},
  {group:"Clark County",office:"County Commission — District G — 4-year term",does:"Sets county policy, adopts the county budget, and governs land use, roads, and county services, including for unincorporated Clark County.",candidates:[
    {name:"Jim Gibson",party:"Democrat",status:"Incumbent",bio:"County commissioner since 2019."},
    {name:"Jon Maxham",party:"Republican",bio:"Internal medicine physician and U.S. Air Force veteran."}
  ]},
  {group:"Clark County",office:"District Attorney — 4-year term",does:"Prosecutes criminal cases on behalf of the people of Clark County and advises county law enforcement.",candidates:[
    {name:"Steve Wolfson",party:"Democrat",status:"Incumbent · unopposed",bio:"District Attorney since 2012."}
  ]},
  {group:"Clark County",office:"County Assessor — 4-year term",does:"Values taxable property in Clark County, administers exemptions, and maintains assessment records. Open seat.",candidates:[
    {name:"Tamicka Washington",party:"Democrat",bio:""},
    {name:"Judy Joe",party:"Republican",bio:""},
    {name:"Lynette Warren",party:"Libertarian",bio:""}
  ]},
  {group:"Clark County",office:"County Clerk — 4-year term",does:"Issues marriage licenses, records county documents, and keeps county records. Clark County elections are run by the separate Registrar of Voters, not the Clerk.",candidates:[
    {name:"Lynn Marie Goya",party:"Democrat",status:"Incumbent",bio:"County Clerk since 2015."},
    {name:"Howell Shaw",party:"Republican",bio:""},
    {name:"George Stamper",party:"Libertarian",bio:""}
  ]},
  {group:"Clark County",office:"County Recorder — 4-year term",does:"Records and preserves real-property documents, deeds, and other public records for Clark County. Open seat.",candidates:[
    {name:"Tanya Flanagan",party:"Democrat",bio:""},
    {name:"Bill Young",party:"Republican",bio:""},
    {name:"Steven T. Borella",party:"Libertarian",bio:""}
  ]},
  {group:"Clark County",office:"County Treasurer — 4-year term",does:"Receives, safeguards, invests, and disburses Clark County public funds.",candidates:[
    {name:"J. \"Ken\" Diaz",party:"Democrat",status:"Incumbent",bio:"County Treasurer since 2023."},
    {name:"Mitchell T. Tracy",party:"Republican",bio:""},
    {name:"Tim J. \"TJ\" Ferreira",party:"Libertarian",bio:""}
  ]},
  {group:"Clark County",office:"Public Administrator — 4-year term",does:"Administers the estates of Clark County residents who die without a qualified person to handle their affairs.",candidates:[
    {name:"Stephanie Itkin-Goodman",party:"Democrat",bio:""},
    {name:"Michael Murphy",party:"Republican",bio:""}
  ]},
  {group:"County courts",office:"Clark County District Court — Department 1 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Bita \"Marie\" Yeager",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 2 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Carli Lynn Kierny",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 3 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Monica Trujillo",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 4 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Nadia Krall",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 5 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Veronica Barisich",party:"Nonpartisan",bio:""},{name:"Tracy Hibbetts",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 6 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Jacqueline M. Bluth",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 7 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Danielle K. Pieper",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 8 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Austin Beaumont",party:"Nonpartisan",bio:""},{name:"Jessica K. Peterson",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 9 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Maria Alice Gall",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 10 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Tierra D. Jones",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 11 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Anna Albertson",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 12 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Dan Gilliam",party:"Nonpartisan",bio:""},{name:"Michelle Leavitt",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 13 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Adam Ganz",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 14 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Tina Talim",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 15 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Joe Hardy Jr.",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 16 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Tim Williams",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 17 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Jennifer Schwartz",party:"Nonpartisan",bio:""},{name:"Jake Villani",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 18 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Mary Kay Holthus",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 19 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Crystal Eller",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 20 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Eric Johnson",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 21 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Tara Clark-Newberry",party:"Nonpartisan",bio:""},{name:"Alex Hubert",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 22 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Susan Johnson",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 23 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Martina Bauhaus",party:"Nonpartisan",bio:""},{name:"Jasmin Lilly-Spells",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 24 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Colleen Brown",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 25 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Kathleen E. Delaney",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 26 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Jessica Goodey",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 27 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Erika Mendoza",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 28 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Noreen C. DeMonte",party:"Nonpartisan",bio:""},{name:"Danielle A. Tarmu",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 29 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Alex Quagge",party:"Nonpartisan",bio:""},{name:"Jacob Reynolds",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 30 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Josh Santeramo",party:"Nonpartisan",bio:""},{name:"Jerry A. Wiese II",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 31 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Joanna S. Kishner",party:"Nonpartisan",bio:""},{name:"Alexandra Beth McLeod",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court — Department 32 — 6-year term",does:"Hears felony criminal cases, civil cases, and family and juvenile matters in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Christy Craig",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department A — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Maria-Belleza D. \"Mari\" Parladé",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department B — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Linda Marquis",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department C — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Gregory G. Gordon",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department D — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Patricia A. Marr",party:"Nonpartisan",bio:""},{name:"Gwynneth Smith",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department E — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Charles \"Chuck\" Hoskin",party:"Nonpartisan",bio:""},{name:"Timothy Treffinger",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department F — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Denise L. Gentile",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department G — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Rhonda K. Forsberg",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department H — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Emily McFarling",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department I — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Soonhee \"Sunny\" Bailey",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department J — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Dedree \"DEE\" Butler",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department K — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Cynthia N. Giuliani",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department L — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"David S. Gibson Jr.",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department M — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Amy M. Mastin",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department N — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Michel Gaudet",party:"Nonpartisan",bio:""},{name:"Kerri Jean Maxey",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department O — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Gina McConnell",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department P — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Jennifer Isso",party:"Nonpartisan",bio:""},{name:"Mary Perry",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department Q — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Bryce C. Duckworth",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department R — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Marilyn A. Caston",party:"Nonpartisan",bio:""},{name:"Bill Henderson",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department S — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Kristine Brewer",party:"Nonpartisan",bio:""},{name:"Randall Forman",party:"Nonpartisan",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department T — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Nadin Cutter",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department U — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Dawn R. Throne",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department V — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Margaret E. Pickard",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department W — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Stacy Rocheleau",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department X — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Heidi Almase",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department Y — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Adriana Rincon White",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Clark County District Court, Family Division — Department Z — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Eighth Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Michele \"Shell\" Mercer",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"Washoe County",office:"County Commission — District 2 — 4-year term",does:"Sets county policy, adopts the county budget, and governs land use, roads, and county services. Open seat — incumbent Michael Clark lost the June Republican primary.",candidates:[
    {name:"Marie Rodriguez",party:"Democrat",bio:"Reno Police Department community services officer."},
    {name:"Jon Killoran",party:"Republican",bio:"CEO of the Reno Tahoe Winter Games Coalition."}
  ]},
  {group:"Washoe County",office:"County Commission — District 3 — 4-year term",does:"Sets county policy, adopts the county budget, and governs land use, roads, and county services.",candidates:[
    {name:"Mariluz Garcia",party:"Democrat",status:"Incumbent",bio:"Commissioner since 2022; commission vice chair."},
    {name:"Troy Regas",party:"Republican",bio:"Manager at a floral wholesale company; first run for office."}
  ]},
  {group:"Washoe County",office:"County Commission — District 5 — 4-year term",does:"Sets county policy, adopts the county budget, and governs land use, roads, and county services. Open seat — incumbent Jeanne Herman is not running for reelection.",candidates:[
    {name:"Brian Wadsworth",party:"Democrat",bio:"COO of Native Public Media; two terms on the Pyramid Lake Paiute Tribal Council."},
    {name:"Rob Pierce",party:"Republican",bio:"Retired automotive specialist; Navy veteran; former county planning commissioner."},
    {name:"Lisa Lee",party:"Libertarian",bio:"Public health doctor; former county Human Services Agency staffer."}
  ]},
  {group:"Washoe County",office:"County Clerk — 4-year term",does:"Issues marriage licenses and keeps county commission and public records. Washoe County elections are run by the separate Registrar of Voters, not the Clerk.",candidates:[
    {name:"Sean McDowell",party:"Democrat",bio:"Reno civil rights attorney."},
    {name:"Duane Meyer",party:"Republican",bio:"Retired Washoe County Sheriff's Office captain; Navy veteran."}
  ]},
  {group:"Washoe County",office:"Public Administrator — 4-year term",does:"Administers the estates of Washoe County residents who die without a will or family to handle their affairs.",candidates:[
    {name:"Blaise Jorgensen",party:"Democrat",bio:"Co-founder and COO of an estate-planning document business."},
    {name:"Nicole Klitzke",party:"Republican",status:"Incumbent",bio:"Public administrator since 2023; more than 20 years in the office."}
  ]},
  {group:"Washoe County",office:"District Attorney — 4-year term",does:"Prosecutes criminal cases on behalf of the people of Washoe County. See Gap List: included as an unopposed November race; confirm against a Washoe sample ballot before publish.",candidates:[
    {name:"Wes Duncan",party:"Republican",status:"Unopposed",bio:"Sparks city attorney since 2022; former Assemblyman. Won the June Republican primary over incumbent Chris Hicks."}
  ]},
  {group:"Washoe County",office:"County Assessor — 4-year term",does:"Values taxable property in Washoe County, administers exemptions, and maintains assessment records. See Gap List: included as an unopposed November race; confirm against a Washoe sample ballot before publish.",candidates:[
    {name:"Chris Sarman",party:"Republican",status:"Incumbent · unopposed",bio:""}
  ]},
  {group:"Washoe County",office:"County Recorder — 4-year term",does:"Records and preserves real-property documents, deeds, and other public records for Washoe County. See Gap List: included as an unopposed November race; confirm against a Washoe sample ballot before publish.",candidates:[
    {name:"Kalie Work",party:"Democrat",status:"Incumbent · unopposed",bio:""}
  ]},
  {group:"Washoe County",office:"County Treasurer — 4-year term",does:"Receives, safeguards, invests, and disburses Washoe County public funds. See Gap List: included as an unopposed November race; confirm against a Washoe sample ballot before publish.",candidates:[
    {name:"Justin Taylor",party:"Republican",status:"Incumbent · unopposed",bio:""}
  ]},
  {group:"County courts",office:"Washoe County District Court — Department 1 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan. Open seat — Judge Kathleen Drakulich retired.",candidates:[
    {name:"Derek C. Dreiling",party:"Nonpartisan",bio:"Senior justice of the peace and family court commissioner."},
    {name:"Edmund \"Joe\" Gorman",party:"Nonpartisan",bio:"Probate commissioner for the Second Judicial District Court."}
  ]},
  {group:"County courts",office:"Washoe County District Court — Department 3 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Tammy M. Riggs",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court — Department 4 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Connie J. Steinheimer",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court — Department 6 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Lynne Jones",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court — Department 7 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Egan K. Walker",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court — Department 8 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Barry Breslow",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court — Department 9 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Scott Freeman",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court — Department 10 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Kathleen A. Sigurdson",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court — Department 15 — 6-year term",does:"Hears felony criminal cases, civil cases over $15,000, and family and juvenile matters in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"David A. Hardy",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court, Family Division — Department 2 — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Dixie Grossman",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court, Family Division — Department 5 — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Kristine E. Riley",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court, Family Division — Department 11 — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Paige Dollinger",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court, Family Division — Department 12 — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Sandra A. Unsworth",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court, Family Division — Department 13 — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[
    {name:"Alexander C. Morey",party:"Nonpartisan",status:"Appointed incumbent",bio:"Already serving as judge in Department 13 after appointment to serve out the retired incumbent's term."},
    {name:"Lance White",party:"Nonpartisan",bio:"Deceased; his name remains on the November 3, 2026 ballot per the Washoe County Registrar of Voters."}
  ]},
  {group:"County courts",office:"Washoe County District Court, Family Division — Department 14 — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Tamatha Schreinert",party:"Nonpartisan",status:"Unopposed",bio:""}]},
  {group:"County courts",office:"Washoe County District Court, Family Division — Department 16 — 6-year term",does:"Hears family matters — divorce, child custody, and related cases — in the Second Judicial District Court. Judicial races are nonpartisan.",candidates:[{name:"Aimee E. Banales",party:"Nonpartisan",status:"Unopposed",bio:""}]}
];
