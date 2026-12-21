// DRAFT ONLY — NOT YET MERGED into assets/ballot-expansion.js. Do not publish or deploy from this file.
// New Hampshire State Senate, general election November 3, 2026 — all 24 districts, 2-year terms.
// Verification date: October 28, 2026.
// Sources (see also final report):
// - NH Secretary of State, Sample Ballots search page: https://www.sos.nh.gov/elections/sample-ballots
//   (form-driven; per-town general-election PDFs could not be extracted in this pass — see GAPS. This is why
//   this file is a DRAFT, not a verified merge.)
// - Wikipedia, "2026 New Hampshire Senate election": https://en.wikipedia.org/wiki/2026_New_Hampshire_Senate_election
//   (district-by-district incumbent / nominee lists and campaign-website links; crawled Oct 25, 2026)
// - BallotReady, New Hampshire Primary Election (Sept 8, 2026 primary fields, used to confirm each party's
//   nominee where a primary was contested): https://www.ballotready.org/elections/new-hampshire-primary-election-3c6a15b4-0296-4292-9bea-548a81644932
// - Seacoastonline / Portsmouth Herald, NH Senate voter guides, Oct 8 and Oct 27, 2026 (Districts 4, 6, 21, 23, 24):
//   https://www.seacoastonline.com/story/news/local/2026/10/08/nh-senate-candidates-seacoast-views-2026-election/92132620007/
//   https://www.seacoastonline.com/story/news/politics/elections/2026/10/27/seacoast-nh-election-2026-voter-guide-candidates-poll-times-places/92251124007/
// - Citizens Count, 2026 NH Senate General Election listings (town pages, e.g. Goffstown / Manchester Ward 1 for
//   District 16): https://www.citizenscount.org/elections
// - NHFC "On Target" 2026 general-election grades (independent reproduction of the full District 1-24 general
//   ballot pairings): https://nhfc-ontarget.org/wp-content/uploads/2026/10/2024-09-17_general_grades_HIllsborough-orange-1.pdf
// - Keene Sentinel, Senate District 9 general-election coverage (Ricciardi vs. McLaughlin):
//   https://www.keenesentinel.com/news/local/senate-district-9-race-ricciardi-mclaughlin-general-election-nh-cheshire-county/article_4e08d5df-5999-43d9-af04-74bc2f45959f.html
// - Concord Ledger, District 7 (Harned unopposed in the Democratic primary, faces Innis Nov 3):
//   https://concordledger.com/democrat-senate-candidate-has-posted-no-statement-on-dnc-vote-that-moved-new-hampshire-out-of-the-first-primary-spot-review-shows
// - Town sample ballot, Allenstown (Nov 3, 2026 general election; confirms District 17: Howard Pearl vs. Robert Lawliss):
//   https://www.allenstownnh.gov/DocumentCenter/View/19769/2027-Allenstown-General-Election-Sample-Ballot---Nov-3rd
// - Londonderry general-election candidate list (confirms District 14: Sharon Carson vs. Timothy T. Wyatt):
//   https://townunderground.com/?p=12989
// - VOTE411 general-election guides (confirm District 13: Daniel J. Paul vs. Laura Telerski; District 17: Howard Pearl
//   vs. Robert Lawliss): http://onyourballot.vote411.org/race-detail.do?id=68950856&party=Dem
// Bios: OMITTED for all candidates. No bio field is included unless a verified neutral bio exists; none was
// verified in this pass, so no bios were invented.
// Incumbency: status:"Incumbent" is used only where the candidate is the current holder of that same Senate
// seat (cross-checked against the 2025-2026 Senate roster). Districts 8 and 13 are open seats (Ward and
// Rosenwald retiring); their nominees carry no Incumbent status.
// GAPS — READ BEFORE MERGING:
// 1. District 6: Democrat Cecil Abels won the Sept 8 primary but announced Oct 17, 2026 that he was ending his
//    campaign (Foster's/Seacoastonline editor's note); Seacoastonline's Oct 27 voter guide describes Gray's
//    challenger as having "dropped out." Whether Abels's name remains printed on the Nov 3 ballot could NOT be
//    verified from an SOS sample ballot in this pass, so Abels is NOT listed below — District 6 is drafted as
//    James Gray only. Do NOT merge District 6 as "unopposed" until an official Rochester/Alton sample ballot is
//    checked.
// 2. District 21: Seacoastonline (Oct 27, 2026) reports Rebecca Perkins Kwoka "unopposed," and she was the sole
//    primary candidate, but NRA-PVF's New Hampshire grades list a "Jeffrey Berlin, Candidate (R)" for District 21
//    (https://www.nrapvf.org/grades/new-hampshire/). Berlin appears in no other general-election source found
//    in this pass. He is OMITTED pending an SOS sample-ballot check; do not merge District 21 as unopposed
//    until that check is done.
// 3. District 10: Donovan Fenton is drafted as the sole candidate. He was the sole primary candidate and the
//    NHFC general grades list only Fenton for District 10, but no SOS sample ballot for Keene was extracted in
//    this pass. Confirm on an official sample ballot before merging as unopposed.
// 4. District 19 name spelling: BallotReady's primary list gives "Michelle Sawyer Moge"; 2024 results and NHFC
//    grades give "Michelle Moge." The draft uses "Michelle Sawyer Moge"; confirm the printed ballot spelling.
// 5. District 20 name form: sources vary between "Pat Long," "Pat T. Long," and "Patrick Long" (the Senate
//    district page gives "Patrick Long"). The draft uses "Patrick Long"; confirm the printed ballot form.
// 6. General limitation: the NH SOS sample-ballot tool is form-driven and its per-town PDFs were not directly
//    retrievable as text in this pass. Every district below is therefore cross-checked against at least two
//    independent reproductions (primary field + general-election guide/grades), but a final SOS sample-ballot
//    spot-check (especially Districts 6, 10, and 21) is still required before merging into ballot-expansion.js.
// 7. No third-party (Libertarian, Independent, Constitution, etc.) State Senate candidates were found in any
//    source for any district in this pass; if an SOS sample ballot shows one, add it — do not assume none exist.
// Completeness: NOT claimed. 24 district entries are drafted, but gaps 1-3 above must be resolved first.

const nhSenateDraft = [
  {group:"State Legislature",office:"State Senate — District 1 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"David Rochefort",party:"Republican",status:"Incumbent"},{name:"Cathleen Fountain",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 2 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Timothy Lang Sr.",party:"Republican",status:"Incumbent"},{name:"Kurt Webber",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 3 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Mark McConkey",party:"Republican",status:"Incumbent"},{name:"Bobbi Boudman",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 4 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"David Watters",party:"Democrat",status:"Incumbent"},{name:"Shawn Mickelonis",party:"Republican"}]},
  {group:"State Legislature",office:"State Senate — District 5 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Suzanne Prentiss",party:"Democrat",status:"Incumbent"},{name:"Conrad Schoeffter",party:"Republican"}]},
  // District 6 — see GAP 1: Cecil Abels (D) won the primary but ended his campaign Oct 17, 2026; ballot-print status unverified, so he is not listed.
  {group:"State Legislature",office:"State Senate — District 6 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"James Gray",party:"Republican",status:"Incumbent"}]},
  {group:"State Legislature",office:"State Senate — District 7 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Dan Innis",party:"Republican",status:"Incumbent"},{name:"Rebecca Harned",party:"Democrat"}]},
  // District 8 — open seat: incumbent Ruth Ward is retiring.
  {group:"State Legislature",office:"State Senate — District 8 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Jim Creighton",party:"Republican"},{name:"David Trumble",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 9 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Denise Ricciardi",party:"Republican",status:"Incumbent"},{name:"Matthew McLaughlin",party:"Democrat"}]},
  // District 10 — see GAP 3: sole candidate per primary field and NHFC general grades; confirm on SOS sample ballot.
  {group:"State Legislature",office:"State Senate — District 10 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Donovan Fenton",party:"Democrat",status:"Incumbent"}]},
  {group:"State Legislature",office:"State Senate — District 11 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Tim McGough",party:"Republican",status:"Incumbent"},{name:"Shannon Chandley",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 12 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Kevin Avard",party:"Republican",status:"Incumbent"},{name:"Carryl Roy",party:"Democrat"}]},
  // District 13 — open seat: incumbent Cindy Rosenwald is retiring.
  {group:"State Legislature",office:"State Senate — District 13 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Laura Telerski",party:"Democrat"},{name:"Daniel J. Paul",party:"Republican"}]},
  {group:"State Legislature",office:"State Senate — District 14 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Sharon Carson",party:"Republican",status:"Incumbent"},{name:"Timothy T. Wyatt",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 15 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Tara Reardon",party:"Democrat",status:"Incumbent"},{name:"Dennis Blankenbeker",party:"Republican"}]},
  {group:"State Legislature",office:"State Senate — District 16 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Keith Murphy",party:"Republican",status:"Incumbent"},{name:"Dian McCarthy",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 17 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Howard Pearl",party:"Republican",status:"Incumbent"},{name:"Robert Lawliss",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 18 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Victoria Sullivan",party:"Republican",status:"Incumbent"},{name:"Leonard Bell",party:"Democrat"}]},
  // District 19 — see GAP 4: "Michelle Sawyer Moge" vs. "Michelle Moge" spelling; confirm printed ballot form.
  {group:"State Legislature",office:"State Senate — District 19 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Regina Birdsell",party:"Republican",status:"Incumbent"},{name:"Michelle Sawyer Moge",party:"Democrat"}]},
  // District 20 — see GAP 5: "Patrick Long" vs. "Pat Long" / "Pat T. Long"; confirm printed ballot form.
  {group:"State Legislature",office:"State Senate — District 20 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Patrick Long",party:"Democrat",status:"Incumbent"},{name:"Patrick Binder",party:"Republican"}]},
  // District 21 — see GAP 2: Seacoastonline reports Kwoka unopposed, but NRA-PVF grades list a Jeffrey Berlin (R); Berlin omitted pending SOS sample-ballot check.
  {group:"State Legislature",office:"State Senate — District 21 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Rebecca Perkins Kwoka",party:"Democrat",status:"Incumbent"}]},
  {group:"State Legislature",office:"State Senate — District 22 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Daryl Abbas",party:"Republican",status:"Incumbent"},{name:"Chris Tardif",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 23 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Bill Gannon",party:"Republican",status:"Incumbent"},{name:"David Childs",party:"Democrat"}]},
  {group:"State Legislature",office:"State Senate — District 24 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[{name:"Debra Altschiller",party:"Democrat",status:"Incumbent"},{name:"Lou Gargiulo",party:"Republican"}]}
];
