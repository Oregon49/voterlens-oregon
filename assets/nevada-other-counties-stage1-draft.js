// Nevada — remaining 15 counties (NOT Clark, NOT Washoe) — STAGE 1 DRAFT (UNPUBLISHED — DO NOT DEPLOY)
// Nov 3, 2026 general election. County-level races ONLY for Carson City,
// Churchill, Douglas, Elko, Esmeralda, Eureka, Humboldt, Lander, Lincoln,
// Lyon, Mineral, Nye, Pershing, Storey, and White Pine. Statewide, state-
// legislative, U.S. House, Supreme Court, Board of Regents, school-board,
// city, fire/GID/township, and ballot-measure contests are NOT included
// (statewide already exists in assets/ballot-expansion.js; Clark and
// Washoe are drafted separately). Township Justices of the Peace are
// excluded as not countywide, except the Carson City Justice and
// Municipal Court Dept. 3 race, included below and flagged — see Gap List.
// Format matches assets/ballot-expansion.js and the sibling Clark/Washoe
// draft (group / office / does / candidates: name, party, status, bio).
// To integrate: append these race entries to the Nevada section's races
// array — do NOT overwrite existing races.
//
// DATE: Oct 28, 2026. UNPUBLISHED DRAFT — DO NOT DEPLOY.
//
// PER-COUNTY VERIFIED STATUS (Oct 28, 2026):
// - VERIFIED from the official general-election sample ballot / ballot
//   guide: Douglas, Churchill, Elko, White Pine, Storey, Humboldt,
//   Lander, Nye.
// - PARTIALLY VERIFIED (official filing list + independent check; no
//   general sample ballot retrieved): Carson City.
// - PARTIAL (verified races only; remainder gapped, see Gap List):
//   Eureka, Esmeralda, Lyon, Mineral, Pershing.
// - GAP — no candidate names verified, zero races included: Lincoln.
//
// SOURCES USED (accessed Oct 28, 2026):
// - Nevada Secretary of State, 2026 election information (certified
//   general list linked here, not directly retrieved):
//   https://www.nvsos.gov/elections/election-information/2026-election-information
// - Douglas County, official "Who is on My Ballot?" page:
//   https://cltr.douglascountynv.gov/elections/2026-election-information/2026_general_election/who-is-on-my-ballot
// - Churchill County, official general-election sample ballot (Style 0):
//   https://www.churchillcountynv.gov/Archive.aspx?ADID=1423
//   Filing/incumbency cross-check, Fallon Post (Mar 2026):
//   https://www.thefallonpost.org/article/8878,candidate-filing-period-opens-march-2
//   https://Www.thefallonpost.org/article/8960,candidate-filing-underway-for-2026-election-cycle-deadline-to-file-is-friday-march-13
//   https://www.thefallonpost.org/article/9015,local-races-take-shape-after-filing-closes-march-13
//   Sheriff appointment cross-check, Fallon Post (Oct 2026):
//   https://www.thefallonpost.org/article/10103,candidates-night-nears-for-oct-6
// - Elko County, official general-election sample ballot (style G3):
//   https://cms2.revize.com/revize/elkocounty/departments/clerk/2026/82723_Elko GENERAL_G3_R3.pdf?t=202609091836320
// - White Pine County, official general-election sample ballot:
//   https://whitepinecounty.net/DocumentCenter/View/14169/2026-General-Election-Sample-Ballot-WPC
// - Storey County, official 2026 general-election guide / sample ballot:
//   https://www.storeycounty.org/DocumentCenter/View/23339
// - Humboldt County, official general-election sample ballot book:
//   https://humboldtcountynv.gov/DocumentCenter/View/8845
//   County elections page (offices up; Montero sole 6th JD filer):
//   https://www.humboldtcountynv.gov/317/Elections
//   Sheriff cross-check (Cardenas is the sitting sheriff), W4News Oct 2026:
//   https://w4news.org/humboldt-bearcat-349764-sole-source-vote-october-5-2026/
// - Lander County, official general-election sample ballot (Precincts 1-8, G2):
//   https://www.landercountynv.org/Lander G2_GESB 2026_Pct 1-8_V4_82727_8.20 FIX.pdf?t=202610011713560
// - Nye County, official general-election page and precinct sample ballots:
//   https://www.nyecountynv.gov/1277/General-Election-November-2026
//   https://www.nyecountynv.gov/DocumentCenter/View/51924
//   https://www.nyecountynv.gov/DocumentCenter/View/51921
//   https://www.nyecountynv.gov/DocumentCenter/View/51923
//   Official primary results (commission primary winners):
//   https://www.nyecountynv.gov/DocumentCenter/View/51331/2026-Primary-Election-Results-PDF
// - Carson City, official filing lists (Carson City Clerk-Recorder):
//   https://www.carsoncity.gov/home/showpublisheddocument/93422
//   https://www.carsoncity.gov/home/showpublisheddocument/93364
//   https://www.carsoncity.gov/home/showpublisheddocument/93394
//   Ballotpedia cross-check (Ward 1, Ward 3, DA):
//   https://ballotpedia.org/City_elections_in_Carson_City,_Nevada_(2026)
//   Sheriff cross-check (Gibson actively campaigning, May/Oct 2026):
//   https://www.gibson4sheriff.com/donate
// - Eureka County, official notice of offices to be filled:
//   https://www.eurekacountynv.gov/media/ctcjroan/notice-of-election-2026.pdf
//   Official primary summary (Commission District 2 result):
//   https://www.eurekacountynv.gov/media/hafnpn3j/eureka2026primarysummaryfinal.pdf
//   DA no-filing report, Eureka Sentinel (Apr 2026):
//   https://eurekasentinel.com/2026/04/16/eureka-county-commission-meeting-april-7-2026/
//   Sheriff filing cross-check, GoodParty:
//   https://GoodParty.org/elections/nv/eureka-county/position/county-sheriff/candidates
//   7th Judicial District races via the White Pine official sample ballot
//   (multicounty district: White Pine, Eureka, Lincoln).
// - Esmeralda County, official 2026 primary summary (nominees + sheriff
//   primary result):
//   https://www.accessesmeralda.com/ESMERALDA 2026PRIMARYSUMMARYFINAL.pdf
//   5th Judicial District races via the Nye official sample ballots
//   (multicounty district: Nye, Esmeralda).
// - Lyon County, sheriff filing cross-check, GoodParty:
//   https://Goodparty.org/elections/nv/lyon-county/position/county-sheriff
//   and Sagebrush Writer (Mar 2026, Pope filed for re-election):
//   https://sagebrushwriter.substack.com (2026 candidate filing period opens)
// - Mineral County, official 2026 primary summary (Recorder result;
//   Sheriff sole candidate):
//   https://mineralcountynv.us/Clerk-Treasurer/Election/ElectionSummaryReportRPTFinal.pdf?t=202606161103310
//   DA cross-check (sole candidate on ballot; resignation effective
//   Nov 8, 2026), W4News (Oct 2026):
//   https://w4news.org/mineral-da-mccormick-november-8-resignation-replacement-process-october-21-2026/
// - Pershing County, official notice of primary election (offices up,
//   incl. Commissioner Seat C):
//   https://cms7files.revize.com/pershingcountynv/document_center/Government/Clerk-Treasurer/elections/2026/Notice-of-Primary-All-Cand2026-11-17-25.pdf?t=202511261618290
//   Lovelock Review-Miner forum reports (Oct 2026):
//   https://www.lovelockreviewminer.com/article/975,candidates-address-local-issues-at-lovelock-forum
//   https://www.lovelockreviewminer.com/article/960,hill-appointed-pershing-county-assessor
//   11th Judicial District race via the Lander official sample ballot
//   (multicounty district: Lander, Pershing, Mineral).
// - NRS 293.260 (2025), declaration of nominees / candidates declared
//   elected at the primary:
//   https://law.justia.com/codes/nevada/chapter-293/statute-293-260/
//   (Used ONLY for the two "not on the November ballot" calls below:
//   a sole nonpartisan filer who receives votes at the primary is
//   declared elected and does not appear on the general ballot; a
//   nonpartisan primary winner with a majority is likewise declared
//   elected. See Gap List.)
//
// GAP LIST — counties, offices, and questions unclear or omitted:
// - Lincoln County: WHOLE COUNTY GAP, zero races. The county elections
//   page published no usable 2026 general schedule, and the Lincoln
//   County Record Oct 16, 2026 general-election special edition is
//   paywalled (summary only seen). No candidate names verified. The
//   7th Judicial District Dept. 1 and Dept. 2 races that appear on the
//   White Pine ballot presumably also appear on Lincoln ballots
//   (multicounty district), but Lincoln-specific confirmation is missing.
// - Eureka County, PARTIAL: Assessor, Clerk-Recorder, and Treasurer
//   names NOT verified (no general sample ballot published; filing-stage
//   data only) — omitted, not invented. District Attorney is NOT on the
//   ballot: no candidate filed by the deadline, including incumbent Ted
//   Beutel (Eureka Sentinel, Apr 2026); the office falls to appointment,
//   so no DA race is listed. Commissioner District 2 is listed as
//   McKay only: he won the Republican primary and no Democratic contest
//   appeared; the Sentinel's general-election edition profiles only the
//   contested local races and does not profile this seat.
// - Esmeralda County, PARTIAL: Auditor/Recorder (joint office) and
//   Clerk-Treasurer names NOT verified — omitted. Sheriff is NOT on the
//   November ballot: Michael A. Tulipat won 60.98% of the June
//   nonpartisan primary (4 candidates), a majority, and is therefore
//   declared elected under NRS 293.260; do not list a Tulipat vs.
//   Cornell general race. Commissioner District 1, Assessor, and
//   District Attorney are the June Republican-primary winners, who
//   advance to the general ballot.
// - Lyon County, PARTIAL: only Sheriff is listed. Commission District 2
//   and District 5 (including a District 5 unexpired term), Recorder,
//   joint Clerk/Treasurer, and District Attorney names/parties NOT
//   verified (no general sample ballot retrieved; the county's 2026
//   primary-results link failed to load) — omitted. A DA race exists
//   (Oct 5, 2026 debate documented) but its candidates are unverified.
// - Mineral County, PARTIAL: only District Attorney and Recorder are
//   listed. Commission Districts A and C, Public Administrator,
//   Assessor, and Clerk-Treasurer names NOT verified — omitted.
//   Sheriff is NOT on the November ballot: Bill Ferguson was the sole
//   nonpartisan filer and received votes at the June primary, so he was
//   declared elected under NRS 293.260. The 11th Judicial District
//   Dept. 1 race (Bryce Shields, unopposed district-wide) presumably
//   also appears on Mineral ballots but is listed here only for
//   Lander and Pershing, where ballot presence was confirmed.
// - Pershing County, PARTIAL: only Assessor and the 11th Judicial
//   District race are listed. Commissioner Seat C (per the official
//   primary notice; GoodParty's "Seat B" is superseded), Public
//   Administrator, and Recorder-Auditor candidates NOT verified —
//   omitted. District Attorney (Derrick Penney, incumbent, vs. Steve
//   Evenson, per the Lovelock forum) and Clerk-Treasurer (Lacey
//   Donaldson, incumbent, vs. Leona Bianchi, per the forum) names ARE
//   verified but their parties are NOT — held from this draft rather
//   than guessed; add them with parties from the general sample
//   ballot. Recorder-Auditor Melanie Hamilton addressed the forum as
//   an unopposed candidate; her party is likewise unverified. Sheriff
//   is NOT on the November ballot: Jerry Allen, the sole filer,
//   received all primary votes and was declared elected under
//   NRS 293.260.
// - Carson City, PARTIALLY VERIFIED: no general sample ballot
//   retrieved. Treasurer (Rasor), Assessor (Adams), and Clerk-Recorder
//   (Hoen) are single filers on the official filing list; they are
//   included because Carson City's unopposed nonpartisan candidates do
//   appear on the general ballot (Ballotpedia shows unopposed Ward 1
//   incumbent Giomi on the general ballot), but confirm against the
//   printed sample ballot. 1st Judicial District Dept. 1 and 2 are
//   included from the Storey County guide (multicounty district:
//   Carson City + Storey); confirm on the Carson City ballot.
//   Justice and Municipal Court Dept. 3 (Pruyt vs. Munnings) is
//   INCLUDED under County courts as a countywide court of the
//   consolidated city-county; the parent may drop it if the merge
//   treats municipal courts as out of scope. Sheriff challenger name
//   form "Don Gibson" follows his campaign materials; the ballot form
//   (Donald vs. Don) is unconfirmed.
// - White Pine County: no sheriff and no public administrator contest
//   appears in the official sample ballot — recorded as omitted from
//   the ballot, not as an oversight.
// - Storey County: no sheriff contest appears in the official
//   guide's ballot-contests section — recorded as omitted from the
//   ballot. Virginia Township Justice of the Peace is township-only
//   and excluded.
// - Humboldt County, court note: the sample-ballot layout interleaves
//   county and city columns. The 6th Judicial District race is listed
//   as Montero only, per the county elections page (sole filer); the
//   names Aroz and Rackley on the same ballot page belong to the
//   Winnemucca city contests, not the district court. Sheriff is
//   listed as Ross vs. Cardenas; Gregory S. Thurston on the same page
//   belongs to a city contest.
// - Multicounty district courts are listed once PER COUNTY whose
//   ballot carries them (1st JD: Carson City + Storey; 5th JD: Nye +
//   Esmeralda; 7th JD: White Pine + Eureka; 11th JD: Lander +
//   Pershing). The merge step should dedupe if the app keys courts by
//   district rather than by county.
// - "None of these candidates" appears on Nevada partisan ballots but
//   is a ballot option, not a candidate, and is NOT listed per race
//   here (same convention as the statewide section).
// - Incumbent markers appear ONLY where a source establishes current
//   officeholding; absence of a marker means unverified, not "open
//   seat." Candidate order was not verified.

const nevadaOtherCountiesStage1Draft = [
  // ================= CARSON CITY (partially verified) =================
  {group:"Carson City",office:"Board of Supervisors — Ward 1 — 4-year term",does:"Carson City's governing board; sets city-county policy, adopts the budget, and oversees services.",candidates:[
    {name:"Robert Stacey Giomi",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]},
  {group:"Carson City",office:"Board of Supervisors — Ward 3 — 4-year term",does:"Carson City's governing board; sets city-county policy, adopts the budget, and oversees services.",candidates:[
    {name:"Curtis Horton",party:"Nonpartisan",status:"Incumbent",bio:""},
    {name:"Mayita Sanchez",party:"Nonpartisan",bio:""}
  ]},
  {group:"Carson City",office:"Sheriff — 4-year term",does:"Chief law-enforcement officer for Carson City; runs patrol, the jail, and court security.",candidates:[
    {name:"Kenneth T. Furlong",party:"Nonpartisan",status:"Incumbent",bio:""},
    {name:"Don Gibson",party:"Nonpartisan",bio:""}
  ]},
  {group:"Carson City",office:"District Attorney — 4-year term",does:"Chief prosecutor for Carson City; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"David A. Bailey",party:"Nonpartisan",bio:""},
    {name:"Kelly Brandon",party:"Nonpartisan",bio:""}
  ]},
  {group:"Carson City",office:"County Treasurer — 4-year term",does:"Manages Carson City funds and financial accounts.",candidates:[
    {name:"Andrew Rasor",party:"Nonpartisan",bio:""}
  ]},
  {group:"Carson City",office:"County Assessor — 4-year term",does:"Values taxable property in Carson City.",candidates:[
    {name:"Kimberly D. Adams",party:"Nonpartisan",bio:""}
  ]},
  {group:"Carson City",office:"County Clerk-Recorder — 4-year term",does:"Keeps public records and recorded documents, issues marriage licenses, and helps administer elections.",candidates:[
    {name:"William Scott Hoen",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]},
  {group:"County courts",office:"Carson City District Court — 1st Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the First Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Jason D. Woodbury",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Carson City District Court — 1st Judicial District, Dept. 2 — 6-year term",does:"Presides over felony, civil, and family cases in the First Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Kristin N. Luis",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Carson City Justice and Municipal Court — Dept. 3 — 6-year term",does:"Hears misdemeanor, traffic, and small-claims cases in Carson City. Judicial races are nonpartisan.",candidates:[
    {name:"Garrit Scott Pruyt",party:"Nonpartisan",bio:""},
    {name:"Gene Edward Munnings",party:"Nonpartisan",bio:""}
  ]},
  // ================= CHURCHILL COUNTY (verified) =================
  {group:"Churchill County",office:"County Commission — District 2 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Myles R. Getto",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Churchill County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Denise L. Mondhink-Felton",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Churchill County",office:"County Clerk/Treasurer — 4-year term",does:"Keeps county records and elections paperwork, and manages county funds.",candidates:[
    {name:"Linda Rothery",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Churchill County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Art Mallory",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Churchill County",office:"Public Administrator — 4-year term",does:"Manages estates of people who die without a will or a known executor.",candidates:[
    {name:"Robert \"Bob\" Getto",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Churchill County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"Tasha Hessey",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Churchill County",office:"Sheriff — 4-year term",does:"Chief county law-enforcement officer; runs patrol, the jail, and court security.",candidates:[
    {name:"Michael J. Davis",party:"Nonpartisan",bio:""},
    {name:"Lee D. Orozco",party:"Nonpartisan",status:"Incumbent",bio:"Appointed sheriff in April 2026 after the death of Sheriff Richard Hickox."}
  ]},
  {group:"County courts",office:"Churchill County District Court — 10th Judicial District — 6-year term",does:"Presides over felony, civil, and family cases in the Tenth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Thomas Stockard",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]},
  // ================= DOUGLAS COUNTY (verified) =================
  {group:"Douglas County",office:"County Commission — District 2 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Sharla Hales",party:"Republican",bio:""}
  ]},
  {group:"Douglas County",office:"County Commission — District 4 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Diane Imbach",party:"Democrat",bio:""},
    {name:"Scott Morgan",party:"Republican",bio:""}
  ]},
  {group:"Douglas County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Trent Tholen",party:"Republican",bio:""}
  ]},
  {group:"Douglas County",office:"County Clerk-Treasurer — 4-year term",does:"Keeps county records and elections paperwork, and manages county funds.",candidates:[
    {name:"Amy Burgans",party:"Republican",bio:""}
  ]},
  {group:"Douglas County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Mark B. Jackson",party:"Republican",bio:""}
  ]},
  {group:"Douglas County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"Shawnyne Garren",party:"Republican",bio:""}
  ]},
  {group:"County courts",office:"Douglas County District Court — 9th Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the Ninth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Nathan Tod Young",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Douglas County District Court — 9th Judicial District, Dept. 2 — 6-year term",does:"Presides over felony, civil, and family cases in the Ninth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Tom Gregory",party:"Nonpartisan",bio:""}
  ]},
  // ================= ELKO COUNTY (verified) =================
  {group:"Elko County",office:"County Commission — District 2 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Scott A. Gavorsky",party:"Republican",bio:""}
  ]},
  {group:"Elko County",office:"County Commission — District 4 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Travis W. Gerber",party:"Republican",bio:""}
  ]},
  {group:"Elko County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Janet L. Iribarne-Hutton",party:"Republican",bio:""}
  ]},
  {group:"Elko County",office:"County Clerk — 4-year term",does:"Keeps county records and helps administer elections.",candidates:[
    {name:"Rebecca \"Becky\" Plunkett",party:"Republican",bio:""}
  ]},
  {group:"Elko County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"D. Mike Smales",party:"Republican",bio:""}
  ]},
  {group:"Elko County",office:"County Treasurer — 4-year term",does:"Manages county funds and financial accounts.",candidates:[
    {name:"Cheryl Paul",party:"Republican",bio:""}
  ]},
  {group:"Elko County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Tyler J. Ingram",party:"Republican",bio:""}
  ]},
  {group:"Elko County",office:"Sheriff — 4-year term",does:"Chief county law-enforcement officer; runs patrol, the jail, and court security.",candidates:[
    {name:"Aitor Narvaiza",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Elko County District Court — 4th Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the Fourth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Kriston N. Hill",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Elko County District Court — 4th Judicial District, Dept. 2 — 6-year term",does:"Presides over felony, civil, and family cases in the Fourth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Al Kacin",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Elko County District Court — 4th Judicial District, Dept. 3 — 6-year term",does:"Presides over felony, civil, and family cases in the Fourth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Mason E. Simons",party:"Nonpartisan",bio:""}
  ]},
  // ================= ESMERALDA COUNTY (partial) =================
  {group:"Esmeralda County",office:"County Commission — District 1 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Mark Stezaker",party:"Republican",bio:""}
  ]},
  {group:"Esmeralda County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Kathleen R. Keyes",party:"Republican",bio:""}
  ]},
  {group:"Esmeralda County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Tim Sutton",party:"Republican",bio:""}
  ]},
  {group:"County courts",office:"Esmeralda County District Court — 5th Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the Fifth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Nathan Gent",party:"Nonpartisan",bio:""},
    {name:"Kimberly A. \"Kim\" Wanker",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Esmeralda County District Court — 5th Judicial District, Dept. 2 — 6-year term",does:"Presides over felony, civil, and family cases in the Fifth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Jason Earnest",party:"Nonpartisan",bio:""},
    {name:"Robert W. Lane",party:"Nonpartisan",bio:""}
  ]},
  // ================= EUREKA COUNTY (partial) =================
  {group:"Eureka County",office:"County Commission — District 2 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Richard \"Rich\" McKay",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Eureka County",office:"Sheriff — 4-year term",does:"Chief county law-enforcement officer; runs patrol, the jail, and court security.",candidates:[
    {name:"Jason Flanagan",party:"Nonpartisan",bio:""},
    {name:"Miles Umina",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Eureka County District Court — 7th Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the Seventh Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Steve L. Dobrescu",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Eureka County District Court — 7th Judicial District, Dept. 2 — 6-year term",does:"Presides over felony, civil, and family cases in the Seventh Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Jane M. Eberhardy",party:"Nonpartisan",bio:""},
    {name:"Dylan V. Frehner",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]},
  // ================= HUMBOLDT COUNTY (verified) =================
  {group:"Humboldt County",office:"County Commission — Seat C — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Giovanni Giordano",party:"Republican",bio:""},
    {name:"Mike Loupas",party:"Independent American Party",bio:""}
  ]},
  {group:"Humboldt County",office:"County Commission — Seat E — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Mark Evatz",party:"Republican",bio:""}
  ]},
  {group:"Humboldt County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Andrew J. Heiser",party:"Republican",bio:""}
  ]},
  {group:"Humboldt County",office:"County Clerk — 4-year term",does:"Keeps county records and helps administer elections.",candidates:[
    {name:"Tami Rae Spero",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Humboldt County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"Tia H. Lange",party:"Republican",bio:""}
  ]},
  {group:"Humboldt County",office:"County Treasurer — 4-year term",does:"Manages county funds and financial accounts.",candidates:[
    {name:"Rhona Lecumberry",party:"Republican",bio:""}
  ]},
  {group:"Humboldt County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Wendy Maddox",party:"Republican",bio:""}
  ]},
  {group:"Humboldt County",office:"Sheriff — 4-year term",does:"Chief county law-enforcement officer; runs patrol, the jail, and court security.",candidates:[
    {name:"Herbert Ross",party:"Nonpartisan",bio:""},
    {name:"Angel Cardenas",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]},
  {group:"County courts",office:"Humboldt County District Court — 6th Judicial District — 6-year term",does:"Presides over felony, civil, and family cases in the Sixth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Michael R. Montero",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]},
  // ================= LANDER COUNTY (verified) =================
  {group:"Lander County",office:"County Commission — District 1 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Randy Artz",party:"Republican",bio:""},
    {name:"Amy L. Nelson",party:"No Political Party",bio:""}
  ]},
  {group:"Lander County",office:"County Commission — District 2 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Michael P. Chopp",party:"Republican",bio:""}
  ]},
  {group:"Lander County",office:"County Commission — District 5 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Alicia A. Price",party:"Republican",bio:""}
  ]},
  {group:"Lander County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Lura Duvall",party:"Republican",bio:""}
  ]},
  {group:"Lander County",office:"County Clerk — 4-year term",does:"Keeps county records and helps administer elections.",candidates:[
    {name:"Molly Gonzalez",party:"Republican",bio:""}
  ]},
  {group:"Lander County",office:"County Treasurer — 4-year term",does:"Manages county funds and financial accounts.",candidates:[
    {name:"Jusdivia \"Justi\" Johnson",party:"Republican",bio:""}
  ]},
  {group:"Lander County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"William E. Schaeffer",party:"Republican",bio:""}
  ]},
  {group:"Lander County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"Alexis \"Lexi\" Reiva",party:"Republican",bio:""}
  ]},
  {group:"Lander County",office:"Sheriff — 4-year term",does:"Chief county law-enforcement officer; runs patrol, the jail, and court security.",candidates:[
    {name:"Arthur Bryan Aten",party:"Nonpartisan",bio:""},
    {name:"Ron Unger",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Lander County District Court — 11th Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the Eleventh Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Bryce Shields",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]},
  // ================= LINCOLN COUNTY: GAP — no races (see header) =================
  // ================= LYON COUNTY (partial: sheriff only) =================
  {group:"Lyon County",office:"Sheriff — 4-year term",does:"Chief county law-enforcement officer; runs patrol, the jail, and court security.",candidates:[
    {name:"Brad Pope",party:"Nonpartisan",status:"Incumbent",bio:""},
    {name:"Timothy Shaffer",party:"Nonpartisan",bio:""}
  ]},
  // ================= MINERAL COUNTY (partial) =================
  {group:"Mineral County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Ryan McCormick",party:"Republican",status:"Incumbent",bio:"Announced resignation effective Nov. 8, 2026; a successor must be appointed."}
  ]},
  {group:"Mineral County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"Kelly Owens",party:"Republican",bio:""}
  ]},
  // ================= NYE COUNTY (verified) =================
  {group:"Nye County",office:"County Commission — District 4 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Anthony Greco",party:"Independent American Party",bio:""},
    {name:"Debra Thomas",party:"Republican",bio:""}
  ]},
  {group:"Nye County",office:"County Commission — District 5 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Christopher Everett Lally",party:"No Political Party",bio:""},
    {name:"Matt Sadler",party:"Republican",bio:""}
  ]},
  {group:"Nye County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Sheree Stringer",party:"Republican",bio:""}
  ]},
  {group:"Nye County",office:"County Clerk — 4-year term",does:"Keeps county records and helps administer elections.",candidates:[
    {name:"Kayla Ball",party:"Republican",bio:""}
  ]},
  {group:"Nye County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"Deborah Beatty",party:"Republican",bio:""}
  ]},
  {group:"Nye County",office:"County Treasurer — 4-year term",does:"Manages county funds and financial accounts.",candidates:[
    {name:"Raelyn Powers",party:"Republican",bio:""}
  ]},
  {group:"Nye County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Brian Kunzi",party:"Republican",bio:""}
  ]},
  {group:"Nye County",office:"Public Administrator — 4-year term",does:"Manages estates of people who die without a will or a known executor.",candidates:[
    {name:"Bill Hockstedler",party:"Republican",bio:""}
  ]},
  {group:"Nye County",office:"Sheriff — 4-year term",does:"Chief county law-enforcement officer; runs patrol, the jail, and court security.",candidates:[
    {name:"Joe McGill",party:"Nonpartisan",bio:""},
    {name:"Dan Pineau",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Nye County District Court — 5th Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the Fifth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Nathan Gent",party:"Nonpartisan",bio:""},
    {name:"Kimberly A. \"Kim\" Wanker",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Nye County District Court — 5th Judicial District, Dept. 2 — 6-year term",does:"Presides over felony, civil, and family cases in the Fifth Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Jason Earnest",party:"Nonpartisan",bio:""},
    {name:"Robert W. Lane",party:"Nonpartisan",bio:""}
  ]},
  // ================= PERSHING COUNTY (partial) =================
  {group:"Pershing County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Jennifer Hill",party:"Republican",status:"Incumbent",bio:"Appointed assessor in October 2026 to fill a vacancy; also the Republican nominee."}
  ]},
  {group:"County courts",office:"Pershing County District Court — 11th Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the Eleventh Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Bryce Shields",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]},
  // ================= STOREY COUNTY (verified) =================
  {group:"Storey County",office:"County Commission — District 2 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"Debeeann Formentini",party:"Republican",bio:""}
  ]},
  {group:"Storey County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Jana V. Seddon",party:"Republican",bio:""}
  ]},
  {group:"Storey County",office:"County Clerk & Treasurer — 4-year term",does:"Keeps county records and elections paperwork, and manages county funds.",candidates:[
    {name:"Jim Hindle",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Storey County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Melanie A. Brantingham",party:"Republican",bio:""}
  ]},
  {group:"Storey County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"Dru McPherson",party:"Republican",bio:""}
  ]},
  {group:"County courts",office:"Storey County District Court — 1st Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the First Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Jason D. Woodbury",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"Storey County District Court — 1st Judicial District, Dept. 2 — 6-year term",does:"Presides over felony, civil, and family cases in the First Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Kristin N. Luis",party:"Nonpartisan",bio:""}
  ]},
  // ================= WHITE PINE COUNTY (verified) =================
  {group:"White Pine County",office:"County Commission — Seat 1 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"David Pratt",party:"Republican",bio:""}
  ]},
  {group:"White Pine County",office:"County Commission — Seat 5 — 4-year term",does:"Sets county policy, adopts the county budget, and oversees county services.",candidates:[
    {name:"George Chachas",party:"Democrat",bio:""},
    {name:"Jose A. Noriega",party:"Republican",bio:""}
  ]},
  {group:"White Pine County",office:"County Assessor — 4-year term",does:"Values taxable property in the county.",candidates:[
    {name:"Burton Hilton",party:"Republican",bio:""}
  ]},
  {group:"White Pine County",office:"County Clerk — 4-year term",does:"Keeps county records and helps administer elections.",candidates:[
    {name:"Nichole Stephey",party:"Republican",bio:""}
  ]},
  {group:"White Pine County",office:"County Recorder — 4-year term",does:"Records deeds, liens, and other public documents.",candidates:[
    {name:"Chrissie Shady",party:"Republican",bio:""}
  ]},
  {group:"White Pine County",office:"County Treasurer — 4-year term",does:"Manages county funds and financial accounts.",candidates:[
    {name:"Catherine M. Bakaric",party:"Republican",bio:""}
  ]},
  {group:"White Pine County",office:"District Attorney — 4-year term",does:"Chief county prosecutor; prosecutes criminal cases and advises law enforcement.",candidates:[
    {name:"Melissa A. Brown",party:"Republican",bio:""}
  ]},
  {group:"County courts",office:"White Pine County District Court — 7th Judicial District, Dept. 1 — 6-year term",does:"Presides over felony, civil, and family cases in the Seventh Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Steve L. Dobrescu",party:"Nonpartisan",bio:""}
  ]},
  {group:"County courts",office:"White Pine County District Court — 7th Judicial District, Dept. 2 — 6-year term",does:"Presides over felony, civil, and family cases in the Seventh Judicial District. Judicial races are nonpartisan.",candidates:[
    {name:"Jane M. Eberhardy",party:"Nonpartisan",bio:""},
    {name:"Dylan V. Frehner",party:"Nonpartisan",status:"Incumbent",bio:""}
  ]}
];
