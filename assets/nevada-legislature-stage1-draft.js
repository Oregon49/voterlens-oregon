// Nevada State Legislature — STAGE 1 DRAFT (UNPUBLISHED, DO NOT DEPLOY)
// Nov 3, 2026 general election. Drafted Oct 28, 2026.
// Format matches assets/ballot-expansion.js (group / office / does /
// candidates: name, party, status). To integrate: append these race
// entries to the existing `nevada` section's races array, then update that
// section's coverage, caveats and sources — do NOT overwrite the existing
// statewide races or Questions 6 and 7.
//
// NEVADA BALLOT NOTE: Nevada ballots also offer "None of These Candidates"
// on partisan races — a Nevada-only ballot option, not listed per race here,
// matching the existing statewide section's approach.
//
// WHICH SENATE DISTRICTS ARE UP IN 2026, AND WHY:
// Nevada has 21 Senate seats with staggered 4-year terms; Assembly members
// serve 2-year terms, so all 42 Assembly districts are up in 2026.
// The 11 Senate districts on the 2026 ballot are the 2022 cohort:
// Districts 2, 8, 9, 10, 12, 13, 14, 16, 17, 20, and 21.
// The other 10 Senate districts are NOT on the 2026 ballot (elected in
// 2024, next up in 2028): Districts 1, 3, 4, 5, 6, 7, 11, 15, 18, and 19.
// This follows the Nevada Senate roster's "next election" column and the
// Clark County 2026 offices list (which lists Clark County Senate districts
// 2, 8, 9, 10, 12, 20, 21; the Washoe/rural seats 13, 14, 16, 17 complete
// the 11). WARNING: one secondary summary (EIN Presswire / Nevada DD
// Council, "2026 Elections in Nevada") lists Senate districts 4, 6 and 18
// as up and 9, 13 and 17 as not up — that list contradicts the Senate
// roster, the Clark County list, the RGJ Washoe matchups, and the
// Ballotpedia-derived 2026 Senate election page, and was NOT followed.
// Unopposed general-election incumbents in this draft: Senate Districts
// 2 (Flores), 10 (Donate) and 14 (Hansen); Assembly Districts 10 (Karris),
// 11 (Moore), 14 (Mosca), 15 (Davila), 17 (Hunt), 24 (Roth), 28 (D'Silva),
// 32 (Hansen), 33 (Gurr) and 38 (Koenig). Open seats (no incumbent on the
// ballot): Senate District 20; Assembly Districts 1, 2, 7, 9, 23, 29, 40
// and 41. All other races show the incumbent with status:"Incumbent".
// Party labels use the existing file's style: Democrat, Republican,
// Independent American, Libertarian, No Political Party.
//
// SOURCES (accessed Oct 28, 2026):
// - Nevada Secretary of State, 2026 General Election Statewide Certified
//   List of Candidates (cited as ref [8] in the 2026 Senate/Assembly
//   election pages below; SOS candidate portal itself is a JS app at
//   https://www.nvsos.gov/SOSCandidateServices/AnonymousAccess/CEFDSearchUU/CertCandList.aspx
//   and could not be read as plain text in this run — confirm every name
//   against a county sample ballot before any publish):
//   https://www.nvsos.gov/SOSCandidateServices/AnonymousAccess/CEFDSearchUU/CertCandList.aspx
// - Clark County Election Department — Contests and Candidates in the
//   2026 Elections (official, June 24, 2026, pre-primary with General*
//   petition-pending flags for No Political Party filers):
//   https://www.clarkcountynv.gov/adobe/assets/urn%3Aaaid%3Aaem%3Afe5dbe41-e2b2-402e-a651-cbe5e6ea53bc/original/as/Contests-Candidates-All-26.pdf
// - Clark County Election Department — Fall 2026 Newsletter, general-
//   election contests list (official, Oct 2026):
//   https://www.clarkcountynv.gov/assets/documents/government/elections/newsletters/cced-newsletter-fall2026.pdf
// - 2026 Nevada Senate election (Ballotpedia-derived, citing the SOS
//   certified list and SOS primary results):
//   https://en.wikipedia.org/wiki/2026_Nevada_Senate_election
// - 2026 Nevada Assembly election (citing SOS filing list and SOS
//   primary results):
//   https://en.wikipedia.org/wiki/2026_Nevada_Assembly_election
// - Reno Gazette Journal — Washoe County 2026 general-election matchups
//   (post-primary, June 18, 2026) and RGJ Reno-Sparks ballot guide
//   (Oct 12, 2026):
//   https://www.rgj.com/story/news/politics/elections/2026/06/18/washoe-county-commission-approves-final-2026-primary-vote-tally-4-to-1/90611924007/
//   https://www.rgj.com/story/news/politics/elections/2026/10/12/2026-midterm-election-guide-to-candidates-on-reno-sparks-ballot/92177449007/
// - The Ballot Brief — Clark County 2026 candidates (Oct 19, 2026,
//   stated to be drawn from SOS filing list + June 9 primary results;
//   used to resolve the petition-pending No Political Party filers):
//   https://theballotbrief.com/state/nevada/clark-county
// - Decent Ballot — Washoe County 2026 guide (Oct 2026, for the AD24
//   unopposed call):
//   https://decentballot.com/washoe-county-nv/
// - NRA-PVF Nevada grades, 2026 (independent cross-check of pairings
//   for Senate Districts 2, 8, 9, 10, 12, 13, 14, 16, 17, 20, 21 and
//   Assembly Districts 1-42):
//   https://www.nrapvf.org/grades/Nevada/
//
// GAP LIST — OMITTED / UNRESOLVED (do NOT treat this draft as complete
// until these are checked against a county sample ballot):
// - Assembly District 24: Andrew Schaefer (No Political Party) was listed
//   by RGJ in March (filing) and June (post-primary matchups) alongside
//   Erica Roth, but the Oct 2026 Washoe guide lists Roth as unopposed.
//   Schaefer is OMITTED here; if his petition qualified, AD24 has 2
//   candidates, not 1.
// - Assembly District 29: Kathryn Nix (Libertarian) appeared as a
//   Libertarian primary filer in the Clark County June list, but appears
//   in neither the Clark Fall general list nor the Oct Ballot Brief
//   general list. OMITTED.
// - Senate District 8 No Political Party trio (Steven S. Cohen, Jamie S.
//   Miller, Robert Morris): listed as General* (petition-pending) in the
//   Clark June list and as on the Nov 3 ballot in the Oct Ballot Brief,
//   but ABSENT from the Clark Fall newsletter general list. They are
//   INCLUDED here on the Ballot Brief + June-list evidence, but this is
//   the draft's weakest verification — confirm on a Clark sample ballot.
//   The same caution applies, to a lesser degree, to the other
//   petition-pending No Political Party candidates included here
//   (AD1 Barnes, AD6 Duncan, AD7 Musick, AD16 Kurys), each confirmed by
//   the Oct Ballot Brief general list.
// - Name-spelling variants: Senate District 10 is "Fabian Donate" in
//   Clark County lists and "Fabian Doñate" elsewhere (draft uses Doñate);
//   Senate District 12 is "Rafael Arroyo" in Clark Fall and
//   "Rafael Arroyo-Montalvo" in the Senate election page (draft uses the
//   fuller form); Assembly District 3 is "Selena Torres" in some sources
//   and "Selena Torres-Fossett" in Clark County lists (draft uses
//   Torres-Fossett). Confirm ballot spellings on a sample ballot.
// - Write-in candidates are not listed; voters must check their official
//   sample ballot.
// - No bios are included beyond incumbent status, per the task: no
//   campaign language, no endorsement, no motive claims.
const nevadaLegislatureStage1 = [
  {group:"State Legislature",office:"State Senate — District 2 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Edgar Flores",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Senate — District 8 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Marilyn Dondero Loop",party:"Democrat",status:"Incumbent"},
    {name:"George E. Harris",party:"Republican"},
    {name:"Steven S. Cohen",party:"No Political Party"},
    {name:"Jamie S. Miller",party:"No Political Party"},
    {name:"Robert Morris",party:"No Political Party"}
  ]},
  {group:"State Legislature",office:"State Senate — District 9 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Melanie Scheible",party:"Democrat",status:"Incumbent"},
    {name:"Maria Thompson",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 10 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Fabian Doñate",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Senate — District 12 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Julie Pazina",party:"Democrat",status:"Incumbent"},
    {name:"Rafael Arroyo-Montalvo",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 13 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Skip Daly",party:"Democrat",status:"Incumbent"},
    {name:"Matthew Buehler",party:"Republican"},
    {name:"Charlene Young",party:"Independent American"}
  ]},
  {group:"State Legislature",office:"State Senate — District 14 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Ira Hansen",party:"Republican",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Senate — District 16 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Lisa Krasner",party:"Republican",status:"Incumbent"},
    {name:"Chrystal Roll",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 17 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Robin Titus",party:"Republican",status:"Incumbent"},
    {name:"Lynne Ballatore",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 20 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"Danielle Gallant",party:"Republican"},
    {name:"Calvin Sandoval",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 21 — 4-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all districts on this ballot are listed so you can find yours.",candidates:[
    {name:"James Ohrenschall",party:"Democrat",status:"Incumbent"},
    {name:"Al Rojas",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 1 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Alexis Elizabeth Esparza",party:"Democrat"},
    {name:"Tarik A. Barnes",party:"No Political Party"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 2 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Kamilah Bywaters",party:"Democrat"},
    {name:"Drew Teitelbaum",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 3 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Selena Torres-Fossett",party:"Democrat",status:"Incumbent"},
    {name:"Joseph P. Silvestri",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 4 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Lisa Cole",party:"Republican",status:"Incumbent"},
    {name:"Eileen Eady",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 5 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Brittney M. Miller",party:"Democrat",status:"Incumbent"},
    {name:"Kelly Quinn",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 6 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Jovan Alexander Jackson",party:"Democrat",status:"Incumbent"},
    {name:"Katherine Duncan",party:"No Political Party"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 7 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Cameron Miller",party:"Democrat"},
    {name:"Anthony Scott Willett",party:"Libertarian"},
    {name:"Michael D. Musick",party:"No Political Party"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 8 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Duy Nguyen",party:"Democrat",status:"Incumbent"},
    {name:"Joseph Charafi",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 9 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Ryan Hampton",party:"Democrat"},
    {name:"Erica Alejandra Neely",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 10 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Venise L. Karris",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 11 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Cinthia Moore",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 12 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Max Carter II",party:"Democrat",status:"Incumbent"},
    {name:"Nancy Roecker",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 13 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Brian Hibbetts",party:"Republican",status:"Incumbent"},
    {name:"Daniel Andrews",party:"Democrat"},
    {name:"Gage C. Beck",party:"Libertarian"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 14 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Erica Mosca",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 15 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Miguel Davila",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 16 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Cecelia González",party:"Democrat",status:"Incumbent"},
    {name:"John Carlo",party:"Republican"},
    {name:"Jasmine Kurys",party:"No Political Party"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 17 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Linda F. Hunt",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 18 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Venicia Considine",party:"Democrat",status:"Incumbent"},
    {name:"Crystal Newton",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 19 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Jason Patchett",party:"Republican",status:"Incumbent"},
    {name:"Zackaraih Lysaght",party:"Libertarian"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 20 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"David Orentlicher",party:"Democrat",status:"Incumbent"},
    {name:"Stan Vaughan",party:"Independent American"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 21 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Elaine Marzola",party:"Democrat",status:"Incumbent"},
    {name:"Patsy A. Carvalho",party:"Republican"},
    {name:"Tighe Galvin",party:"Libertarian"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 22 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Melissa Hardy",party:"Republican",status:"Incumbent"},
    {name:"Shenea Booth",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 23 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Denise Daniels Fanning",party:"Republican"},
    {name:"Jan Allen Aspelund",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 24 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Erica Roth",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 25 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Selena La Rue Hatch",party:"Democrat",status:"Incumbent"},
    {name:"Michael A. Ginsburg",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 26 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Richard DeLong",party:"Republican",status:"Incumbent"},
    {name:"Sam Baugh",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 27 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Heather Goulding",party:"Democrat",status:"Incumbent"},
    {name:"Veronica Cortes",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 28 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Reuben D'Silva",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 29 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Alex J. Pereszlenyi",party:"Democrat"},
    {name:"Joe Ludwig",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 30 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Natha Anderson",party:"Democrat",status:"Incumbent"},
    {name:"Trista Gomez",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 31 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Jill Dickman",party:"Republican",status:"Incumbent"},
    {name:"Neal Schwartz",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 32 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Alexis Hansen",party:"Republican",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 33 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Bert Gurr",party:"Republican",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 34 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Hanadi Nadeem",party:"Democrat",status:"Incumbent"},
    {name:"Brandon Davis",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 35 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Rebecca Edgeworth",party:"Republican",status:"Incumbent"},
    {name:"Joe Spica",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 36 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Gregory T. Hafen II",party:"Republican",status:"Incumbent"},
    {name:"Jon Penn Junejo",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 37 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Shea Backus",party:"Democrat",status:"Incumbent"},
    {name:"Jill Douglass",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 38 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Gregory Koenig",party:"Republican",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 39 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Blayne Osborn",party:"Republican",status:"Incumbent"},
    {name:"Erich Obermayr",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 40 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Julie Butler",party:"Republican"},
    {name:"Oscar Fuentes",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 41 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Kelly Chapman",party:"Republican"},
    {name:"Vinny Spotleson",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Assembly — District 42 — 2-year term",does:"Votes on state laws and the state budget. You vote in only one Assembly district; all districts are listed so you can find yours.",candidates:[
    {name:"Tracy Brown-May",party:"Democrat",status:"Incumbent"},
    {name:"Christopher Brandlin",party:"Republican"}
  ]}
];
