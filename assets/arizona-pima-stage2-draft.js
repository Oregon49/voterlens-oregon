// Pima County, Arizona — STAGE 2 DRAFT (UNPUBLISHED — DO NOT DEPLOY)
// Nov 3, 2026 general election. Countywide and precinct races only; this
// draft does NOT duplicate the Tucson city guide, and it does NOT include
// state, federal, legislative, school-board, fire-district, or other
// special-district races. JP and Constable races apply only to voters in
// that precinct — a voter sees only one JP race and one Constable race.
// Format matches assets/ballot-expansion.js (group / office / does /
// candidates: name, party, status, bio), plus a measures array in the
// same code/title/text/yes/no shape used elsewhere in that file.
// To integrate: append these race entries to the Arizona section's races
// array and the measure to its measures array, then update that section's
// coverage, caveats and sources.
//
// SOURCES USED (fetched Oct 28, 2026):
// - Pima County Democratic Party voter guide (candidate list + short bios):
//   https://www.pimadems.org/voter-guide
// - PimaVote Democratic voter guide (office descriptions + short bios):
//   https://pimavote.com/voter_guide.php?adr_id=all
// - Ballotpedia, Pima County, Arizona, elections, 2026 (race index):
//   https://ballotpedia.org/Pima_County,_Arizona,_elections,_2026
// - Ballotpedia, Victoria Steele (JP Precinct 1, general + primary):
//   https://ballotpedia.org/Victoria_Steele
// - Ballotpedia, Arturo Peralta (Constable Precinct 2, write-in, Democrat):
//   https://ballotpedia.org/Arturo_Peralta
// - Ballotpedia, Pima County expenditure-limit measure (Prop 425 text):
//   https://ballotpedia.org/Pima_County,_Arizona,_Increase_the_Base_for_Calculating_Annual_Expenditure_Limits_Measure_(November_2026)
// - 2026 Arizona judicial election (10 Pima Superior Court retentions):
//   https://en.wikipedia.org/wiki/2026_Arizona_judicial_election
// - Tucson Spotlight, 10 Pima County judges up for retention (Oct 16, 2026):
//   https://www.tucsonspotlight.org/10-pima-county-judges-up-for-retention-this-november/
// - Tucson Spotlight, Pima County Prop. 425 (Oct 9, 2026):
//   https://www.tucsonspotlight.org/pima-county-prop-425-would-raise-spending-limit-by-610m/
// - Tucson Agenda, The local races to watch (primary challengers + BOS D5
//   remainder-of-term rule): https://www.tucsonagenda.com/p/the-local-races-to-watch
// - Tucson Daily Brief, Who They Are: Pima County (Cano + Giacomino
//   appointments on the Nov 3, 2026 ballot):
//   http://tucsondailybrief.com/who-they-are/pima-county.html
// - Governor's office, Giacomino appointment (Apr 11, 2025):
//   https://azgovernor.gov/office-arizona-governor/news/2025/04/governor-katie-hobbs-makes-appointments-pima-county-clerk
// - General-election candidate lists cross-checked against vote.online
//   Arizona (BOS D5, Clerk, JP 1/3/6/7/8, Constable 2/3/9):
//   http://vote.online/arizona
// - Primary party labels for JP 7, JP 8 and Constable 3 via The Daily Elm's
//   compilation of the Blue Voter Guide / Luminaria lists:
//   https://www.thedailyelm.com/p/lets-take-back-arizona-yeah
// - Blog for Arizona, Treasurer appointment to end of Dec 2028 term:
//   https://blogforarizona.net/pima-county-bd-of-supervisors-appoint-jorge-soto-to-pima-county-treasurer-position/
// - Trista di Genova, independent write-in candidacy (own Substack):
//   https://tristadigenova.substack.com/p/lock-up-the-govt
// - Citizen Portal, Matthew R. Lev appointed Constable Precinct 9 (Dec 17, 2024):
//   https://citizenportal.ai/articles/6677851/Arizona/Pima-County/Board-appoints-Matthew-R-Lev-as-constable-for-Justice-Precinct-9-board-asks-for-review-of-constable-procedures
// NOT READ IN THIS RUN: the Pima County Elections official sample ballot
// and the Arizona Secretary of State candidate app (apps.arizona.vote) —
// its candidate table could not be read as plain text. Confirm every
// name, party and precinct against an official sample ballot before
// any publish.
//
// GAP LIST — OMITTED OR UNVERIFIED (do not treat this draft as complete):
// - Sheriff, County Attorney, Assessor, Recorder, Treasurer, and County
//   Superintendent of Schools: NOT on the Nov 3, 2026 ballot. These offices
//   were last elected in 2024 with terms running through 2028. The
//   Treasurer vacancy (Brian Johnson resigned June 15, 2026) was filled by
//   Board appointment (Jorge Soto) to the end of December 2028, so it is
//   not a 2026 ballot race on the sources used; confirm on the sample ballot.
// - Board of Supervisors Districts 1, 2, 3 and 4: not on the 2026 ballot;
//   only District 5 (special election for the remainder of the term) is.
// - Justice of the Peace Precincts 2, 4, 9 and 10: no 2026 general-election
//   listing found in the sources used; do not add without a sample ballot.
// - Constable precincts other than 2, 3 and 9: no 2026 general-election
//   listing found in the sources used; do not add without a sample ballot.
// - PARTY UNVERIFIED — shown with party:"" (not guessed): Rodney Hopkins
//   (JP 3), Francis Dowuona-Impraim (JP 6), Gerard Acuña and Matthew R.
//   Leve (Constable 9). Verify party from the official sample ballot.
// - SPELLING FLAGS: "Matthew R. Leve" (vote.online general list) vs
//   "Matthew R. Lev" (appointment report) — draft uses Leve. "Ray Carroll"
//   (vote.online) vs "Raymond Carroll" (other sources) — draft uses Ray.
// - Central Arizona Water Conservation District Pima seats: election
//   cancelled as uncontested; incumbents deemed elected Aug 25, 2026 —
//   not on the ballot, excluded.
// - Tucson city Propositions 421 and 422: city measures, excluded here
//   because the Tucson city guide already covers them.
// - Bios left as "" where no neutral, factual bio could be verified from
//   a credible source (notably Jeff Rhodes, Letitia Martin, Gerard Acuña,
//   Francis Dowuona-Impraim); do not fill from campaign material.
const arizonaPimaStage2 = [
  {group:"Pima County",office:"Board of Supervisors — District 5 — special election (remainder of term)",does:"Sets county public policy, approves the county budget, sets property tax levies, and oversees county services including roads, parks, libraries, and health and public defense services. This special election fills the remainder of the term after the seat was vacated.",candidates:[
    {name:"Andrés Cano",party:"Democrat",status:"Incumbent",bio:"Appointed to the Board in 2025; previously served three terms in the Arizona House, including as Minority Leader, and earned a Master of Public Administration from Harvard."},
    {name:"Jeff Rhodes",party:"Republican",bio:""},
    {name:"Trista di Genova",party:"Independent",status:"Write-in candidate",bio:"Educator, multimedia journalist, and independent researcher."}
  ]},
  {group:"Pima County",office:"Clerk of the Superior Court — 4-year term",does:"Serves as the official record keeper and financial officer for the County Superior Court, maintaining court records, overseeing jury selection, processing court-ordered fees, fines and victim restitution, issuing marriage licenses, and accepting passport applications.",candidates:[
    {name:"James W. Giacomino",party:"Democrat",status:"Incumbent",bio:"Appointed Clerk of the Superior Court in 2025 by Governor Katie Hobbs; worked in the Clerk's office for 14 years before the appointment."}
  ]},
  {group:"Pima County",office:"Justice of the Peace — Precinct 1 — 4-year term",does:"Handles civil cases involving up to $10,000 in dispute, small claims, traffic violations, evictions, misdemeanor criminal cases, and preliminary felony hearings; also issues search warrants and restraining orders and performs marriage ceremonies.",candidates:[
    {name:"Victoria Steele",party:"Democrat",status:"Incumbent",bio:"Justice of the Peace since January 2023; previously served in the Arizona House (2013-2016) and Arizona Senate (2019-2023)."}
  ]},
  {group:"Pima County",office:"Justice of the Peace — Precinct 3 — 4-year term",does:"Handles civil cases involving up to $10,000 in dispute, small claims, traffic violations, evictions, misdemeanor criminal cases, and preliminary felony hearings; also issues search warrants and restraining orders and performs marriage ceremonies.",candidates:[
    {name:"Sara Mae Williams",party:"Democrat",status:"Incumbent",bio:"First elected Tohono O'odham Nation Justice of the Peace for Pima County; served as Presiding Justice of the Peace and has been on the bench since 2023."},
    {name:"Rodney Hopkins",party:"",bio:"Adult-education and GED teacher for about 19 years."}
  ]},
  {group:"Pima County",office:"Justice of the Peace — Precinct 6 — special election (remainder of term)",does:"Handles civil cases involving up to $10,000 in dispute, small claims, traffic violations, evictions, misdemeanor criminal cases, and preliminary felony hearings; also issues search warrants and restraining orders and performs marriage ceremonies.",candidates:[
    {name:"Morgan Miholich",party:"Democrat",bio:"Pima County Deputy Attorney in the Community Protection Bureau; has worked in the criminal justice system for 20 years."},
    {name:"Francis Dowuona-Impraim",party:"",bio:""}
  ]},
  {group:"Pima County",office:"Justice of the Peace — Precinct 7 — 4-year term",does:"Handles civil cases involving up to $10,000 in dispute, small claims, traffic violations, evictions, misdemeanor criminal cases, and preliminary felony hearings; also issues search warrants and restraining orders and performs marriage ceremonies.",candidates:[
    {name:"Ray Carroll",party:"Republican",status:"Incumbent",bio:"Former Pima County Supervisor; Justice of the Peace for Precinct 7 since 2017."}
  ]},
  {group:"Pima County",office:"Justice of the Peace — Precinct 8 — 4-year term",does:"Handles civil cases involving up to $10,000 in dispute, small claims, traffic violations, evictions, misdemeanor criminal cases, and preliminary felony hearings; also issues search warrants and restraining orders and performs marriage ceremonies.",candidates:[
    {name:"Kristel Ann Foster",party:"Democrat",status:"Incumbent",bio:"Former Tucson Unified school board member and educator for nearly 20 years; has presided over Justice Court and Pima County's Domestic Violence Specialty Court since 2022."},
    {name:"William Parven",party:"Republican",bio:"Practicing attorney for over 15 years in Tucson since 2014; approved to substitute as a justice of the peace pro tem."}
  ]},
  {group:"Pima County",office:"Constable — Precinct 2 — 4-year term",does:"Serves as the law enforcement and process-serving arm of the Justice of the Peace Court, serving summonses, subpoenas and arrest warrants, seizing property to satisfy court judgments, carrying out evictions, and providing in-court security.",candidates:[
    {name:"Francisco Lopez",party:"Democrat",status:"Incumbent",bio:"Career experience in law enforcement."},
    {name:"Arturo Peralta",party:"Democrat",status:"Write-in candidate",bio:"Palo Verde High School graduate; career experience in law enforcement."}
  ]},
  {group:"Pima County",office:"Constable — Precinct 3 — 4-year term",does:"Serves as the law enforcement and process-serving arm of the Justice of the Peace Court, serving summonses, subpoenas and arrest warrants, seizing property to satisfy court judgments, carrying out evictions, and providing in-court security.",candidates:[
    {name:"Letitia Martin",party:"Democrat",bio:""},
    {name:"Eric Krznarich",party:"Republican",bio:"Pima County constable."}
  ]},
  {group:"Pima County",office:"Constable — Precinct 9 — special election (remainder of term)",does:"Serves as the law enforcement and process-serving arm of the Justice of the Peace Court, serving summonses, subpoenas and arrest warrants, seizing property to satisfy court judgments, carrying out evictions, and providing in-court security.",candidates:[
    {name:"Gerard Acuña",party:"",bio:""},
    {name:"Matthew R. Leve",party:"",status:"Incumbent",bio:"Appointed constable for Justice Precinct 9 effective January 1, 2025."}
  ]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"J. Alan Goodwin",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Janet C. Bostwick",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Danelle Liwski",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Sandra M. Bensley",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Catherine M. Woods",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Kathleen A. Quigley",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Laurie B. San Angelo",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Cynthia Kuhn",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Jeffrey T. Bergin",party:"Nonpartisan",bio:""}]},
  {group:"Pima County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Randi L. Burnett",party:"Nonpartisan",bio:""}]}
];
const arizonaPimaStage2Measures = [
  {code:"Proposition 425",title:"Pima County permanent base adjustment",text:"Permanently adjusts Pima County's state-imposed 1979-80 expenditure base by $70,000,000. County documents estimate the fiscal year 2027-28 expenditure limit would rise from about $817 million to about $1.43 billion, an increase of about $610 million.",yes:"Allow Pima County to permanently adjust its 1979-80 base expenditure limit by $70 million.",no:"Do not allow Pima County to adjust its 1979-80 base expenditure limit."}
];
