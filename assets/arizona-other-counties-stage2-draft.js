// ============================================================================
// ARIZONA — REMAINING COUNTIES (all except Maricopa and Pima)
// General election, November 3, 2026 — STAGE 2 DRAFT
// UNPUBLISHED DRAFT — DO NOT DEPLOY
// Drafted: October 28, 2026
//
// SCOPE: Countywide offices actually on the 2026 ballot in each county, plus
// Justice of the Peace / Constable races where cleanly verified, plus
// countywide ballot measures where verified. City, school-board, fire-district,
// and community-college races are OUT of scope and are noted only in the gap
// list where found. Statewide appellate retentions (Arizona Supreme Court and
// Court of Appeals) appear on these ballots but are OUT of scope here.
// Superior Court retention votes apply ONLY in merit-selection counties
// (here: Coconino and Pinal). In the other counties in this draft, Superior
// Court judges are contested partisan elections, NOT retentions.
//
// RULES APPLIED: No invented candidates, parties, or bios. Where a race,
// candidate, party, or term could not be verified from at least one credible
// source, the item is OMITTED and listed in the per-county GAP LIST below.
// "Incumbent" is used only where a source states the person currently holds
// the office. Single-name official general lists and sole primary winners
// are treated as unopposed general-election contests, subject to write-ins.
// Bios are short, neutral, and factual; empty string means none verified.
//
// SOURCES USED (with URLs):
// Pinal:
//  - The Decent Ballot, Pinal County: https://decentballot.com/pinal-county-az/
//  - 2026 Arizona judicial election (retention lists): https://en.wikipedia.org/wiki/2026_Arizona_judicial_election
//  - AZ Commission on Judicial Performance Review, judges on the 2026 ballot for retention (updated 09/30/26):
//    https://storage.googleapis.com/production-constantcontact-v1-0-0/490/149490/viEAsYr8/a90c5d69bcdc43768eeea8cf7d9e364a?fileName=1. ARIZONA JUDGES ON THE 2026 BALLOT FOR RETENTION (UPDATED) 09 30 26.pdf
// Yavapai:
//  - Yavapai County 2026 unofficial signature requirements: https://www.yavapaivotes.gov/files/assets/elections/v/2/documents/candidate-packets/nonpartisan-packet/04-2026-unofficial-signature-requirements.pdf
//  - JournalAZ 2026 primary results: http://journalaz.com/2026/07/21/2026-primary-election-results/
//  - SignalsAZ primary results: https://www.signalsaz.com/articles/arizona-2026-primary-unofficial-results-at-100-reporting/
//  - Yavapai County primary voter guide (BOS District 2): https://yavapaivotes.gov/files/assets/elections/v/1/documents/ld1_yavapai_bos2_final.pdf
// Mohave:
//  - Mohave County 2026 General Election County Candidates (official): https://www.mohave.gov/departments/elections/2026-general-election-county-candidates/
//  - Mohave County 2026 General Election mass sample ballot (official): https://mohave.gov/media/sbinfmbq/mohave-general-election-ballot-mass-sample.pdf
//  - Mohave County July 21, 2026 Primary official results: https://mohave-002-us.govstack.com/media/amsjmtha/primary-summary-results-report.pdf
// Yuma:
//  - Yuma County Board of Supervisors Resolution No. 2026-22: https://destinyhosted.com/yumacdocs/2026/BOSREG/20260518_1723/14419_RESOLUTION_2026-22.pdf
//  - Yuma County Proposition 435 informational presentation (Oct 5, 2026): https://destinyhosted.com/yumacdocs/2026/BOSREG/20261005_1738/14684_AI_%2314684_Proposition_435_AEL_Informational_Presentation_Oct_5_2026_Final.pdf
//  - Yuma County expenditure-limitation page: https://www.yumacountyaz.gov/government/board-of-supervisors/expenditure-limitation
//  - Citizens Clean Elections Commission 2026 General Candidate Statement Pamphlet (Clerk, p. 143), via Yuma Informed: https://yumainformed.com/elections/2026
// Cochise:
//  - Cochise County 2026 Candidate Information (official): https://www.cochise.az.gov/652/2026-Candidate-Information
// Coconino:
//  - Coconino County 2026 offices document: https://www.coconino.az.gov/DocumentCenter/View/68067/2026Offices
//  - Coconino County Candidates page: https://www.coconino.az.gov/3424/Candidates
//  - AZ Daily Sun, Oct 12, 2026 (via SpotOn Arizona): https://staging.spotonarizona.com/northern-arizona/1462199/election-2026-mid-term-races.html
//  - AZ Commission on Judicial Performance Review retention list (URL under Pinal above)
//  - Coconino County court filing, Apr 6, 2026 (Brad Crossland, Clerk): https://www.coconino.az.gov/DocumentCenter/View/72251/CR202600367-Arraignment
//  - Coconino County June 30, 2025 financial report (county officials, Feb 29, 2026): https://www.azauditor.gov/sites/default/files/2026-03/CoconinoCountyJune30_2025AnnualComprehensiveFinancialReport.pdf
//  - Blue Voter Guide, Civic Engagement Beyond Voting endorsements (general-election candidate list): https://bluevoterguide.org/endorser-org/Civic_Engagement_Beyond_Voting/AZ/5449
// Navajo:
//  - Navajo County 2026 Candidate Handbook: https://www.navajocountyaz.gov/DocumentCenter/View/2163/2026-Candidate-Handbook
//  - Navajo County July 21, 2026 primary canvass (Board of Supervisors packet, July 30, 2026): https://public.destinyhosted.com/navajdocs/2026/BOS/20260730_455/AGENDApacket_07-30-26_0436_454.pdf
//  - Painted Desert Tribune, July 14, 2026: https://www.tribunenewsnow.com/candidates-face-off-in-next-weeks-primary-election/
//  - Navajo County Superior Court roster: https://navajocounty.arizonacourt.us/superior-court.html
// Apache:
//  - Apache County 2026 Filed Statements of Interest: https://www.apachecountyaz.gov/accnt_591117/site_591118/Documents/2026-Filed-Statements-of-Interest.pdf
//  - Apache County 2026 Official Signature Requirements: https://www.apachecountyaz.gov/accnt_591117/site_591118/Documents/2026-Official-Signature-Requirements.pdf
//  - Apache County July 21, 2026 Primary Official Canvass (AZ Secretary of State): https://apps.azsos.gov/election/2026/canvass/2026_Primary_Canvass_Apache.pdf
// Santa Cruz:
//  - Santa Cruz County 2026 General Election Local Candidates and Propositions list, updated Aug 25, 2026 (official):
//    https://www.santacruzcountyaz.gov/DocumentCenter/View/24148/Santa-Cruz-County-AZ---2026-General-Election-Local-Candidates-and-Propositions-List_Updated-08262026
// Gila:
//  - Gila County Candidate Handbook 2026: https://cms3.revize.com/revize/gilacounty/government/elections/docs/Candidate%20Handbook%202026.pdf
//  - Gila County 2026 Unofficial Candidates for Office (county PDF, March 2026): https://www.gilacountyaz.gov/government/elections/docs/2026 Unofficial Candidates Gila County.pdf?t=202603021714470
// Graham:
//  - Graham County Candidates & Propositions (official): https://graham.az.gov/498/Candidates-Propositions
// Greenlee:
//  - Greenlee County 2026 Official List of Candidates: https://greenlee.az.gov/wp-content/uploads/2020/07/2026-Official-List-of-Candidates.pdf
//  - Greenlee County July 21, 2026 Primary Unofficial Results: https://greenlee.az.gov/wp-content/uploads/2020/07/Summary-Report.pdf
// La Paz:
//  - La Paz County 2026 Primary Election County Candidates (Apr 8, 2026): https://az-lapazcounty.civicplus.com/DocumentCenter/View/9671/2026-Primary-Election-County-Candidates
//  - La Paz County July 21, 2026 Primary Election Canvass Summary Report: https://lapaz.gov/DocumentCenter/View/9802/PRIMARY-ELECTION-CANVASS--SUMMARY-REPORT
//  - La Paz County Board of Supervisors minutes, Apr 28, 2026 (current officeholders): https://www.lapaz.gov/AgendaCenter/ViewFile/Minutes/_04282026-1155
//
// RESOLVED SOURCE DISCREPANCIES (do not re-litigate without new evidence):
//  - Pinal retentions: 6 judges (incl. Steven J. Fuller) per Wikipedia and the
//    Judicial Performance Review list; The Decent Ballot lists only 5, omitting
//    Fuller. This draft uses 6.
//  - Coconino retentions: Ted Reed and Joshua C. Steinlage per the Judicial
//    Performance Review list; Wikipedia erroneously lists "Ted Reed" twice.
//  - Mohave Division 5: no Division 5 contest appears on the official 2026
//    general candidates page or the general sample ballot; it is NOT up in 2026.
//  - Mohave Division 7: Jeffrey B. Haws lost the July 21 Republican primary to
//    Kenneth L. Gregory (14,598 to 14,177); the general ballot lists Gregory alone.
//  - Mohave Cerbat Constable: Edward Carman won the Republican primary, but the
//    official general ballot lists Robert "Joey" McEuen (Republican). The general
//    ballot controls; McEuen is used here.
//  - Yuma Proposition 435 IS the county measure referred by BOS Resolution
//    2026-22 (permanent $6.2M base adjustment); City Propositions 436 and 437
//    are City of Yuma measures, not countywide, and are excluded.
//
// PER-COUNTY GAP LIST (items OMITTED because they could not be cleanly verified):
//  - Pinal: no countywide ballot measure verified; Central Arizona College
//    Governing Board District 5 and school-board/city races found but out of
//    countywide scope; party of write-in Constable Precinct 3 candidate Shanna
//    Martinez unverified.
//  - Yavapai: JP/Constable general-ballot placement is inferred from July 21
//    primary results, not confirmed from a general list; no countywide measure
//    verified; Board of Supervisors Districts 1, 3, 4, 5 and Sheriff, County
//    Attorney, Assessor, Recorder, Treasurer, Superintendent are NOT on the
//    2026 ballot per the county signature-requirements document.
//  - Mohave: no countywide measure verified; Mohave Community College
//    Governing Board Districts 2 and 5 (Robert S. Arp, Diane Singer) found but
//    out of countywide scope; Board of Supervisors, Sheriff, County Attorney,
//    Assessor, Recorder, Treasurer, Superintendent are NOT on the 2026 ballot
//    per the official county-candidates page.
//  - Yuma: full general candidate list NOT verified — Board of Supervisors,
//    Sheriff, County Attorney, Assessor, Recorder, Treasurer, Superintendent
//    status on the 2026 ballot unverified; Superior Court divisions actually up
//    unverified (Division 1 seat vacant after Judge Mark Wayne Reeves retired,
//    with gubernatorial vacancy applications due Nov 13, 2026, so Division 1 is
//    likely NOT an elected contest in 2026); Justice of the Peace finalists
//    unverified (incumbent precinct mapping conflicts across sources); city
//    races (e.g. City of San Luis Mayor/Council) out of scope.
//  - Cochise: Constable Precincts 1, 2, 4, 6 blank on the official page — no
//    candidate vs. write-in unknown; no countywide measure verified; school
//    overrides, city propositions, and district boards on the county Elections
//    page are district/city items, out of scope.
//  - Coconino: Clerk candidate party unverified (Bradley Crossland is verified
//    as the sitting clerk and as a general-election candidate by two
//    independent general-election guides, but no source states his party);
//    all Justice of the Peace names (Flagstaff, Fredonia, Page, Williams) and
//    Constable names unverified — OMITTED despite the county offices document
//    listing those offices as up in 2026; no countywide measure verified.
//  - Navajo: Clerk of the Court name/party unverified; Justice of the Peace
//    Precincts 1-6 names unverified; Constable Precincts 1, 2, 4, 5, 6 names
//    unverified (a Democratic primary write-in, Robert Black Jr., 333 votes in
//    Precinct 4, is NOT treated as a verified general-ballot candidate);
//    no countywide measure verified.
//  - Apache: general-election opposition, if any, to Clerk winner Samceita
//    Begay, County Attorney Jasmine Blackwater-Nygren, and Superior Court
//    Judge Michael Latham unverified (Republican primaries for those offices
//    had only write-ins); Constable Precinct 1 (Round Valley) has no named
//    candidate (write-ins only); independent JP Precinct 2 filer Criss
//    Candelaria's general-ballot status unverified; Annell Hounshell (Clerk)
//    and Paul Guy Jr. (JP Precinct 3) filed statements of interest but do not
//    appear in primary results and are NOT included; no countywide measure
//    verified.
//  - Santa Cruz: Proposition 427 (Pima County Joint Technical Education
//    District No. 11 bonds, $250,000,000), City of Nogales Proposition 418, and
//    City of Nogales Mayor race are district/city items, out of scope.
//  - Gila: general-ballot confirmation for each single filer is inferred from
//    the March 2026 unofficial candidate list, not confirmed from a general
//    list or primary results; no countywide measure verified.
//  - Graham: Proposition 404 full text unverified (title only: permanent base
//    expenditure limitation); Proposition 403 (Thatcher), 405 (Safford general
//    plan), and 406 (Safford school bond) are town/school items, out of scope;
//    Justice of the Peace precinct number for Stephanie Newton unverified.
//  - Greenlee: no official candidate filed for Superior Court Judge, Justice
//    of the Peace Precinct 1, Constable Precinct 1, or Constable Precinct 2
//    (primary results show only write-in totals — any general-election
//    write-in candidates unverified); Sheriff is NOT on the 2026 ballot;
//    no countywide measure verified.
//  - La Paz: Constable has no named general-ballot candidate (John Hoge filed
//    as a Democratic write-in; the Republican primary had only unassigned
//    write-ins, 171 votes); general-ballot confirmation for single filers
//    Noeltner, Dyer, Lewis, and Lucas is inferred from the April primary
//    nomination list, not confirmed from a general list; Town of Parker and
//    Town of Quartzsite races out of scope; no countywide measure verified.
// ============================================================================

window.ARIZONA_OTHER_COUNTIES_STAGE2_DRAFT = [
  // ---------------- PINAL COUNTY ----------------
  {group:"Pinal County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Rebecca Padilla",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Justice of the Peace — Precinct 1 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Shaun Babeu",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Justice of the Peace — Precinct 2 (Casa Grande) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Dean Dill",party:"Democrat",bio:""},
    {name:"Reginald Winston",party:"Republican",status:"Incumbent",bio:"Casa Grande justice of the peace since March 2025, appointed by the Board of Supervisors; judge pro tem since 2022."}
  ]},
  {group:"Pinal County",office:"Justice of the Peace — Precinct 3 (Central Pinal) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"George Arredondo Sr.",party:"Democrat",bio:"Coolidge Unified school board member, term 2022-2026; ran for County Supervisor District 1 in 2024."},
    {name:"Glenda Stewart",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Justice of the Peace — Precinct 4 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Patricia Glover",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Justice of the Peace — Precinct 5 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Nancy Discher",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Justice of the Peace — Precinct 6 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Kelly Gremmel",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Constable — Precinct 1 (Pioneer / San Tan Valley) — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Elizabeth Reed",party:"Democrat",bio:""},
    {name:"Mal Osgood",party:"Republican",status:"Incumbent",bio:"Precinct 1 constable, term 2023-2026."}
  ]},
  {group:"Pinal County",office:"Constable — Precinct 2 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Scott Elliott",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Constable — Precinct 3 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Shanna Martinez",party:"",bio:"Write-in candidate."}
  ]},
  {group:"Pinal County",office:"Constable — Precinct 4 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"William Griffin",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Constable — Precinct 5 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Christopher Alvarado",party:"Republican",bio:""}
  ]},
  {group:"Pinal County",office:"Constable — Precinct 6 (Apache Junction) — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Susan Bates",party:"Democrat",bio:""},
    {name:"Ted Gremmel",party:"Republican",status:"Incumbent",bio:"Precinct 6 constable, per the county directory."}
  ]},
  {group:"Pinal County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[
    {name:"Jessica K. Dixon",party:"Nonpartisan",bio:""},
    {name:"Steven J. Fuller",party:"Nonpartisan",bio:""},
    {name:"Danielle Harris",party:"Nonpartisan",bio:""},
    {name:"Delia R. Neal",party:"Nonpartisan",bio:""},
    {name:"Karen F. Palmer",party:"Nonpartisan",bio:""},
    {name:"Daniel A. Washburn",party:"Nonpartisan",bio:""}
  ]},
  // ---------------- YAVAPAI COUNTY ----------------
  {group:"Yavapai County",office:"Board of Supervisors — District 2 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county departments and services.",candidates:[
    {name:"Marie Moore",party:"Republican",bio:"Mayor of Camp Verde, small business operator, and longtime Yavapai County resident who has lived, worked, and raised her family there for over 30 years, with roots in agriculture; appointed to Town Council in 2022, elected later that year, now serving as Mayor. She won the July 21 Republican primary over Wiley Cline; no Democrat filed."}
  ]},
  {group:"Yavapai County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Charlie Van Landingham",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Superior Court Judge — Division 1 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Michael P. McGill",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Superior Court Judge — Division 2 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"John D. Napper",party:"Republican",status:"Incumbent",bio:"Presiding judge."}
  ]},
  {group:"Yavapai County",office:"Superior Court Judge — Division 3 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Josh Butner",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Superior Court Judge — Division 5 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Henry Whitmer",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Superior Court Judge — Division 6 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Anna Young",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Justice of the Peace — Prescott — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Douglas Suits",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Justice of the Peace — Verde Valley — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"David Gordon",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Justice of the Peace — Bagdad / Yarnell — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Dennis Dowling",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Justice of the Peace — Mayer — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Ed Cocchiola",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Justice of the Peace — Seligman — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Ben Emery",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Constable — Prescott — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Ron Williams",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Constable — Verde Valley — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Brandon Rumpf",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Constable — Bagdad / Yarnell — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Bill Risen",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Constable — Mayer — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Donny Oen",party:"Republican",bio:""}
  ]},
  {group:"Yavapai County",office:"Constable — Seligman — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Schylar Cloudt",party:"Republican",bio:"Republican primary write-in winner."}
  ]},
  // ---------------- MOHAVE COUNTY ----------------
  {group:"Mohave County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Christina Spurlock",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Superior Court Judge — Division 1 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Megan A. McCoy",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Superior Court Judge — Division 2 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Derek Carlisle",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Superior Court Judge — Division 3 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Steven Moss",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Superior Court Judge — Division 4 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Aaron Demke",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Superior Court Judge — Division 6 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Eric E. Gordon",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Superior Court Judge — Division 7 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Kenneth L. Gregory",party:"Republican",bio:"Won the July 21 Republican primary over Jeffrey B. Haws."}
  ]},
  {group:"Mohave County",office:"Superior Court Judge — Division 8 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Douglas Camacho",party:"Republican",bio:"The 8th Division was approved effective July 1, 2025; its contest is up for election in 2026."}
  ]},
  {group:"Mohave County",office:"Justice of the Peace — Kingman, Precinct 1 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Dave Huerta",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Justice of the Peace — Lake Havasu, Precinct 2 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Jennifer Brodie",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Justice of the Peace — Bullhead, Precinct 3 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Jon Moss",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Justice of the Peace — North Canyon, Precinct 4 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Barbara Joy Brown",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Justice of the Peace — Cerbat, Precinct 5 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"David Jay Wayt",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Constable — Kingman, Precinct 1 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Timothy F. Griepp",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Constable — Lake Havasu, Precinct 2 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Martin Standsberry",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Constable — Bullhead, Precinct 3 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"John Deese",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Constable — North Canyon, Precinct 4 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Michael K. Hoggard",party:"Republican",bio:""}
  ]},
  {group:"Mohave County",office:"Constable — Cerbat, Precinct 5 — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Robert \"Joey\" McEuen",party:"Republican",bio:""}
  ]},
  // ---------------- YUMA COUNTY ----------------
  {group:"Yuma County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Bobbie Jo Daily",party:"Republican",bio:""}
  ]},
  {group:"Yuma County — Countywide measures",code:"Proposition 435",title:"Permanent adjustment to the county expenditure base",text:"Permanently increases Yuma County's 1979-80 expenditure base by $6.2 million, beginning in fiscal year 2027-28, for calculating the county's annual expenditure limitation. Referred to voters by the Board of Supervisors (Resolution No. 2026-22, May 18, 2026). This changes the spending limit calculation; it does not raise taxes, create fees, or generate new revenue.",yes:"Approve the permanent $6.2 million base adjustment.",no:"Reject it; keep the current 1979-80 expenditure base."},
  // ---------------- COCHISE COUNTY ----------------
  {group:"Cochise County",office:"County Recorder — 2-year term",does:"Records property documents, maintains public records, and oversees voter registration and early voting.",candidates:[
    {name:"Billy Cloud",party:"Republican",bio:""}
  ]},
  {group:"Cochise County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Amy Hunley",party:"Republican",bio:""}
  ]},
  {group:"Cochise County",office:"Justice of the Peace — Precinct 1 (Bisbee) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Janus Poppe",party:"Democrat",bio:""}
  ]},
  {group:"Cochise County",office:"Justice of the Peace — Precinct 2 (Douglas) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Christopher Crucilla",party:"Republican",bio:""},
    {name:"Juan Flores",party:"Democrat",bio:""}
  ]},
  {group:"Cochise County",office:"Justice of the Peace — Precinct 3 (Benson) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Randy Judd",party:"Republican",bio:""}
  ]},
  {group:"Cochise County",office:"Justice of the Peace — Precinct 4 (Willcox) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Trevor Ward",party:"Republican",bio:""}
  ]},
  {group:"Cochise County",office:"Justice of the Peace — Precinct 5 (Sierra Vista) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Kenneth Curfman",party:"Republican",bio:""}
  ]},
  {group:"Cochise County",office:"Justice of the Peace — Precinct 6 (Bowie) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Ruben Adame",party:"Democrat",bio:""}
  ]},
  {group:"Cochise County",office:"Constable — Precinct 3 (Benson) — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Jon Drummond",party:"Republican",bio:""}
  ]},
  {group:"Cochise County",office:"Constable — Precinct 5 (Sierra Vista) — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Melissa Wirthlin",party:"Republican",bio:""}
  ]},
  {group:"Cochise County",office:"Superior Court Judge — Division I — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Joel Larson",party:"Democrat",bio:""}
  ]},
  {group:"Cochise County",office:"Superior Court Judge — Division II — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Deana Champagne",party:"Republican",bio:""}
  ]},
  {group:"Cochise County",office:"Superior Court Judge — Division III — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"David Thorn",party:"Republican",bio:""}
  ]},
  // ---------------- COCONINO COUNTY ----------------
  {group:"Coconino County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Bradley Crossland",party:"",status:"Incumbent",bio:"Appointed Clerk of the Superior Court by the presiding judge in January 2026. Party unverified — see gap list."}
  ]},
  {group:"Coconino County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[
    {name:"Ted Reed",party:"Nonpartisan",bio:""},
    {name:"Joshua C. Steinlage",party:"Nonpartisan",bio:""}
  ]},
  // ---------------- NAVAJO COUNTY ----------------
  {group:"Navajo County",office:"Superior Court Judge — Division I — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Joseph S. Clark",party:"Republican",status:"Incumbent",bio:"Division I judge; sole Republican primary candidate."}
  ]},
  {group:"Navajo County",office:"Constable — Precinct 3 (Snowflake) — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Michelle Hunt",party:"Republican",bio:"Won the July 21 Republican primary over Roger Harston."}
  ]},
  // ---------------- APACHE COUNTY ----------------
  {group:"Apache County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Samceita Begay",party:"Democrat",bio:"Won the July 21 Democratic primary over Wendy Shepherd, 6,637 to 4,837."}
  ]},
  {group:"Apache County",office:"County Attorney — 2-year term",does:"Prosecutes criminal cases for the county and serves as the county government's lawyer.",candidates:[
    {name:"Jasmine Blackwater-Nygren",party:"Democrat",bio:"Unopposed in the July 21 Democratic primary, 9,869 votes."}
  ]},
  {group:"Apache County",office:"Superior Court Judge — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Michael Latham",party:"Democrat",bio:"Unopposed in the July 21 Democratic primary, 10,554 votes."}
  ]},
  {group:"Apache County",office:"Justice of the Peace — Precinct 1 (Round Valley) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Gary Ciminski",party:"Republican",bio:""}
  ]},
  {group:"Apache County",office:"Justice of the Peace — Precinct 2 (St. Johns) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Butch Gunnels",party:"Republican",bio:"Won the July 21 Republican primary over Jared Raban, 680 to 409."}
  ]},
  {group:"Apache County",office:"Justice of the Peace — Precinct 3 (North Star) — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Jay Yellowhorse",party:"Democrat",bio:"Won the July 21 Democratic primary over Phefelia Bradley, 6,429 to 4,127."}
  ]},
  {group:"Apache County",office:"Constable — Precinct 2 (St. Johns) — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Lance Pearce",party:"Republican",bio:""}
  ]},
  {group:"Apache County",office:"Constable — Precinct 3 (North Star) — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Sam Wood",party:"Democrat",bio:""}
  ]},
  // ---------------- SANTA CRUZ COUNTY ----------------
  {group:"Santa Cruz County",office:"County School Superintendent — term ending January 2029",does:"Oversees county school services, supports school districts, and administers county education programs.",candidates:[
    {name:"Maya M. Donnelly",party:"Democrat",bio:"Won the Democratic primary over Sonia Sanchez."}
  ]},
  {group:"Santa Cruz County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Juan Pablo Guzman",party:"Democrat",bio:""}
  ]},
  {group:"Santa Cruz County",office:"Justice of the Peace — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Miguel A. López",party:"Democrat",bio:"Won the Democratic primary over Adriana Olaiz."}
  ]},
  {group:"Santa Cruz County",office:"Constable — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Joel Hathaway",party:"Democrat",bio:""}
  ]},
  {group:"Santa Cruz County",office:"Superior Court Judge — Division 1 — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Robert Gilliland",party:"Nonpartisan",bio:""},
    {name:"Anna Montoya",party:"Nonpartisan",bio:""}
  ]},
  {group:"Santa Cruz County — Countywide measures",code:"Proposition 417",title:"Permanent adjustment to the county expenditure base",text:"Proposal referred by the Santa Cruz County Board of Supervisors for a permanent adjustment to the county's 1979-80 expenditure base.",yes:"Allow the county to adjust its 1979-80 base expenditure limit.",no:"Do not allow the adjustment."},
  // ---------------- GILA COUNTY ----------------
  {group:"Gila County",office:"Superior Court Judge — Division II — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Timothy Wright",party:"Republican",bio:""}
  ]},
  {group:"Gila County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Anita Escobedo",party:"Democrat",bio:""}
  ]},
  {group:"Gila County",office:"County Recorder — 2-year term",does:"Records property documents, maintains public records, and oversees voter registration and early voting.",candidates:[
    {name:"Wendy Mannigel-Smith",party:"Republican",bio:""}
  ]},
  {group:"Gila County",office:"Justice of the Peace — Globe Regional — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Jordon Reardon",party:"Democrat",bio:""}
  ]},
  {group:"Gila County",office:"Justice of the Peace — Payson Regional — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Donald Garvin",party:"Republican",bio:""}
  ]},
  {group:"Gila County",office:"Constable — Globe Regional — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Ruben Mancha",party:"Democrat",bio:""}
  ]},
  {group:"Gila County",office:"Constable — Payson Regional — 4-year term",does:"Serves court papers, enforces justice-court orders, and assists with evictions in the precinct.",candidates:[
    {name:"Tony McDaniel",party:"Republican",bio:""}
  ]},
  // ---------------- GRAHAM COUNTY ----------------
  {group:"Graham County",office:"Justice of the Peace — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Stephanie Newton",party:"Republican",bio:""}
  ]},
  {group:"Graham County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Heidi Torrio",party:"Republican",bio:""}
  ]},
  {group:"Graham County",office:"Superior Court Judge — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Michael Peterson",party:"Republican",bio:""}
  ]},
  {group:"Graham County — Countywide measures",code:"Proposition 404",title:"Permanent base expenditure limitation",text:"Graham County permanent base expenditure limitation. Full measure text not verified — see gap list.",yes:"Approve the permanent base expenditure limitation.",no:"Reject it; keep the current limitation."},
  // ---------------- GREENLEE COUNTY ----------------
  {group:"Greenlee County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Madeline Montoya",party:"Democrat",status:"Incumbent",bio:"Democratic primary, 410 votes, 100%."}
  ]},
  {group:"Greenlee County",office:"Justice of the Peace — Precinct 2 — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Mindy Claridge",party:"Republican",bio:"Republican primary, 262 votes, 100%."}
  ]},
  // ---------------- LA PAZ COUNTY ----------------
  {group:"La Paz County",office:"County Assessor — 4-year term",does:"Values property in the county for tax purposes and maintains property records.",candidates:[
    {name:"Kari Ann Noeltner",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"La Paz County",office:"Justice of the Peace — 4-year term",does:"Hears misdemeanors, small civil claims, traffic cases, and preliminary hearings in a local justice court.",candidates:[
    {name:"Tiffany Dyer",party:"Republican",status:"Incumbent",bio:"Republican primary, 1,725 votes, unopposed."}
  ]},
  {group:"La Paz County",office:"County School Superintendent — 4-year term",does:"Oversees county school services, supports school districts, and administers county education programs.",candidates:[
    {name:"Lonnie Lewis",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"La Paz County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps Superior Court records, files court documents, and manages court fees and jury service.",candidates:[
    {name:"Hollie Lucas",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"La Paz County",office:"Superior Court Judge — 4-year term",does:"Hears felony criminal cases, major civil cases, family law, and probate matters in the county's trial court.",candidates:[
    {name:"Thomas Dorsey",party:"Republican",bio:"Won the July 21 Republican primary over Anita Dale, 943 to 758."}
  ]}
];
