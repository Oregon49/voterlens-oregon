// DRAFT ONLY — DO NOT MERGE INTO assets/ballot-expansion.js WITHOUT REVIEW.
// New Hampshire House of Representatives, general election November 3, 2026.
// Hillsborough County and Rockingham County ONLY. PARTIAL DRAFT.
// Verification date: October 28, 2026 (research pass).
//
// SOURCES (seat counts = vote-for-up-to numbers):
// - NH General Court, RSA 662:5, State Representative Districts
//   https://gc.nh.gov/rsa/html/LXIII/662/662-5.htm
//   (district boundaries and number of representatives per district; the
//   vote-for-up-to number for each entry below equals that statutory seat count)
// - NH Secretary of State, Sample Ballots search page (official ballot source;
//   the page itself is a form, so town ballots could not be bulk-extracted here)
//   https://www.sos.nh.gov/elections/sample-ballots
// - Citizens Count, 2026 NH House General Election town/district pages
//   (e.g. https://www.citizenscount.org/nh/hillsborough/bedford ,
//   https://www.citizenscount.org/nh/hillsborough/manchester-ward-8 ,
//   https://www.citizenscount.org/nh/hillsborough/manchester-ward-10 ,
//   https://www.citizenscount.org/nh/hillsborough/manchester-ward-3 ,
//   https://www.citizenscount.org/nh/hillsborough/weare ,
//   https://www.citizenscount.org/nh/hillsborough/hudson ,
//   https://www.citizenscount.org/nh/district/nh-house-hillsborough-county-district-12 ,
//   https://www.citizenscount.org/nh/district/nh-house-hillsborough-county-district-26 ,
//   https://www.citizenscount.org/nh/district/nh-house-hillsborough-county-district-27 ,
//   https://www.citizenscount.org/nh/district/nh-house-hillsborough-county-district-34 ,
//   https://www.citizenscount.org/nh/district/nh-house-rockingham-county-district-17 ,
//   https://www.citizenscount.org/nh/district/nh-house-rockingham-county-district-31 )
// - Seacoastonline / Portsmouth Herald, Exeter-area, Portsmouth-area and Hampton-area
//   2026 NH House candidate guides (Oct 6-7, 2026, and Oct 27, 2026 voter guide)
//   https://www.seacoastonline.com/story/news/politics/elections/2026/10/07/exeter-area-nh-house-candidates-share-views-ahead-of-the-2026-election/92109551007/
//   https://www.seacoastonline.com/story/news/politics/elections/2026/10/06/portsmouth-area-nh-house-candidates-share-views-before-2026-election/92102367007/
//   https://www.seacoastonline.com/story/news/politics/elections/2026/10/07/hampton-area-nh-house-candidates-share-views-ahead-of-the-2026-election/92107700007/
//   https://www.seacoastonline.com/story/news/politics/elections/2026/10/27/seacoast-nh-election-2026-voter-guide-candidates-poll-times-places/92251124007/
// - NHFC On Target, 2026 general report card, Hillsborough
//   https://nhfc-ontarget.org/wp-content/uploads/2026/10/2024-09-17_general_grades_HIllsborough-orange-1.pdf
// - Keene Sentinel, Hillsborough 33 (Oct 2026)
//   https://www.keenesentinel.com/news/local/house-race-for-peterborough-and-sharon-wheeler-amanda-allen-leishman-kimberly-thomas-2026-election/article_24094985-b286-4478-972a-286986929351.html
// - BallotReady, 2026 NH primary candidate lists (used only to cross-check which
//   primary candidates advanced; general slates above rest on Citizens Count /
//   Seacoast / NHFC, not on the primary lists alone)
//   https://www.ballotready.org/elections/new-hampshire-primary-election-3c6a15b4-0296-4292-9bea-548a81644932
// - Wikipedia, 2026 New Hampshire House of Representatives election (campaign-
//   website lists and retirement/vacancy lists; used ONLY as a cross-check, never
//   as the sole source for a slate, because its website lists omit candidates
//   without campaign websites)
//   https://en.wikipedia.org/wiki/2026_New_Hampshire_House_of_Representatives_election
//
// COVERAGE: 43 of 85 districts in the two counties (21 Hillsborough, 22 Rockingham),
// 166 candidates, 93 seats. The other 42 districts are NOT in this file; see GAPS.
// Bios are omitted throughout rather than invented. "Incumbent" is used only where
// Citizens Count, Seacoastonline, or the current-member lists verified the person
// as a current holder of a House seat in that district. Former representatives
// (e.g. William Infantine, Jane Ellen Beaulieu) are NOT marked Incumbent.
//
// GAPS — districts omitted, and why (do not guess these):
// - Hillsborough 1, 3, 4, 5, 7, 8, 9, 10, 11, 14, 16, 17, 18, 20, 21, 22, 24, 25,
//   30, 31, 32, 40, 42, 43 (24 districts): full general slate not confirmed from
//   two independent sources in this pass. In particular:
//   * Hillsborough 40 (4 seats, floterial): R slate confirmed (Carlos Gonzalez,
//     Lynne Cumming, Bill O'Brien, Robert Rivera) and D incumbents confirmed
//     (Erin Kerwin, Mark MacKenzie, Trinidad Tellez), but the 4th Democrat is
//     unresolved: Leo Bernier and Robert Richard-Snipes tied at 1,667 votes in
//     the Sept. 8 Democratic primary (Manchester Ink Link / Critical Report),
//     and Citizens Count ward pages show only an unnamed silhouette for that slot.
//   * Hillsborough 17 (2 seats): Rob Fox (D), Sean Parr (D), Ben Prescott (R)
//     appear in NHFC, but a possible additional candidate was not ruled out.
//   * Hillsborough 33: printed-ballot candidates only are listed; Amanda Allen
//     is a write-in candidate (Keene Sentinel) and is therefore not in the
//     candidates array — confirm write-in handling before publishing.
// - Rockingham 1, 2, 3, 4, 5, 7, 8, 9, 13, 14, 15, 16, 17, 18, 20, 25, 34, 35
//   (18 districts): full general slate not confirmed from two independent
//   sources in this pass. In particular:
//   * Rockingham 17 (4 seats, Windham): Citizens Count lists Katelyn Kuttab (R,
//     incumbent), Bob Lynn (R, incumbent), Charles McMahon (R, incumbent),
//     David Martsolf (D), Darryn Remillard (D); Wikipedia's campaign-website
//     list additionally names Daniel Popovici-Muller (R), a former incumbent
//     in the district. Whether Popovici-Muller is on the 2026 general ballot
//     was not resolved — do not add him without an SOS sample ballot check.
//   * Rockingham 25 (9 seats, Salem): Republican slate of 9 confirmed across
//     Salem GOP / Wikipedia lists (Lorie Ball, George Kassas, Dennis Mannion,
//     Valerie McDonnell, Joe Sweeney, Ed Huminick, John Janigian, John Sytek,
//     Susan Vandecasteele), but the Democratic slate beyond Claudia DeFuria,
//     Kienen Dyer and Donna Loranger was not confirmed.
// - PARTY-LABEL FLAGS (exact ballot label needs an SOS sample-ballot check):
//   * Hillsborough 27, Timothy J. Coffin: Citizens Count "Independent/Other";
//     entered here as "Independent".
//   * Hillsborough 12, Kyle Haines: Citizens Count "Independent/Other";
//     entered here as "Independent".
//   * Hillsborough 13, C. Mark DelSesto: Citizens Count "Independent/Other";
//     entered here as "Independent".
//   * Hillsborough 37, Daryl D'Angelo: NHFC "(I)"; Independent Political Report
//     says she qualified by petition as an independent using the Classic Liberal
//     designation. Entered here as "Independent"; confirm the printed designation.
//   * Rockingham 23, Kirsten Larsen Schultz: Seacoastonline "third-party";
//     entered here as "Third-party"; exact ballot designation unverified.
//   * Rockingham 32, Kaley Dvorak: Seacoastonline post-primary lists her as
//     third-party, while Wikipedia's campaign-website list labels her (D).
//     Entered here as "Third-party" per Seacoastonline; confirm against the
//     SOS sample ballot before publishing.
//   * Rockingham 11: Kevin Khan was listed as a third-party candidate but
//     Seacoastonline reports he is no longer running; he is excluded.
// - NO SOS BULK CANDIDATE LIST WAS LOCATED: the SOS sample-ballot page is a
//   per-town form, so the authoritative per-district check for every gap above
//   (and for the six party-label flags) still requires pulling the individual
//   town/city sample ballots from https://www.sos.nh.gov/elections/sample-ballots
//   or the town clerks. Candidate ORDER was not verified for any district.

const NH_HOUSE_HILLSBOROUGH_ROCKINGHAM_DRAFT = [
  {group:"State Legislature",office:"State House — Hillsborough 2 — 2-year term (vote for up to 7)",does:"Votes on state laws and the state budget. Vote for up to seven candidates.",candidates:[
    {name:"Brian Labrie",party:"Republican",status:"Incumbent"},
    {name:"Kristin Noble",party:"Republican",status:"Incumbent"},
    {name:"John Schneller",party:"Republican",status:"Incumbent"},
    {name:"Phil Greazzo",party:"Republican"},
    {name:"Peter Kujawski",party:"Republican"},
    {name:"Pat MacMonagle",party:"Republican"},
    {name:"Matthew Castanien",party:"Republican"},
    {name:"Catherine A. Rombeau",party:"Democrat",status:"Incumbent"},
    {name:"Todd C. Fahey",party:"Democrat"},
    {name:"John K. Fitzgerald",party:"Democrat"},
    {name:"Jeffrey L. Kerr",party:"Democrat"},
    {name:"Ryan Nugent",party:"Democrat"},
    {name:"Geoffrey Wellington",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 6 — 2-year term (vote for up to 3)",does:"Votes on state laws and the state budget. Vote for up to three candidates.",candidates:[
    {name:"Lee Ann Kluger",party:"Democrat",status:"Incumbent"},
    {name:"Michele Roussel Buckley",party:"Democrat"},
    {name:"Adam Thompson",party:"Democrat"},
    {name:"Daniel Richardson",party:"Republican"},
    {name:"Doris Hohensee",party:"Republican"},
    {name:"Elena Pavlou",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 12 — 2-year term (vote for up to 8)",does:"Votes on state laws and the state budget. Vote for up to eight candidates.",candidates:[
    {name:"Bill Boyd",party:"Republican",status:"Incumbent"},
    {name:"Julie Miles",party:"Republican",status:"Incumbent"},
    {name:"Maureen Mooney",party:"Republican",status:"Incumbent"},
    {name:"Jeanine Notter",party:"Republican",status:"Incumbent"},
    {name:"Adam Presa",party:"Republican",status:"Incumbent"},
    {name:"Kevin Francis Ballantine",party:"Republican"},
    {name:"Nancy A. Murphy",party:"Democrat",status:"Incumbent"},
    {name:"Rosemarie Rung",party:"Democrat",status:"Incumbent"},
    {name:"Wendy Thomas",party:"Democrat",status:"Incumbent"},
    {name:"Rebecca Boutin",party:"Democrat"},
    {name:"Matthew Brown",party:"Democrat"},
    {name:"Marc Nozell",party:"Democrat"},
    {name:"Mary Beth Raven",party:"Democrat"},
    {name:"Kyle Haines",party:"Independent"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 13 — 2-year term (vote for up to 6)",does:"Votes on state laws and the state budget. Vote for up to six candidates.",candidates:[
    {name:"Dillon Dumont",party:"Republican",status:"Incumbent"},
    {name:"Catherine Kenny",party:"Republican",status:"Incumbent"},
    {name:"Andrew Prout",party:"Republican",status:"Incumbent"},
    {name:"Jordan Ulery",party:"Republican",status:"Incumbent"},
    {name:"Robert Wherry",party:"Republican",status:"Incumbent"},
    {name:"Tom Trost",party:"Republican"},
    {name:"James Battis",party:"Democrat"},
    {name:"Jim Caron",party:"Democrat"},
    {name:"Kate Messner",party:"Democrat"},
    {name:"Don Staveley",party:"Democrat"},
    {name:"C. Mark DelSesto",party:"Independent"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 15 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Mark McLean",party:"Republican",status:"Incumbent"},
    {name:"Mark Proulx",party:"Republican",status:"Incumbent"},
    {name:"Michael Farley",party:"Democrat"},
    {name:"Michael Fitzell",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 19 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Matt Drew",party:"Republican",status:"Incumbent"},
    {name:"Mickey Mullin",party:"Republican"},
    {name:"Jane Ellen Beaulieu",party:"Democrat"},
    {name:"Chrissy Simonds",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 23 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Jean Leniol Jeudy",party:"Democrat",status:"Incumbent"},
    {name:"Mary Ngwanda Georges",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 26 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Brian D. Cole",party:"Republican",status:"Incumbent"},
    {name:"Henry Emele",party:"Republican"},
    {name:"Patrick N. Long",party:"Democrat",status:"Incumbent"},
    {name:"Mary C. Freitas",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 27 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Mary Murphy",party:"Republican",status:"Incumbent"},
    {name:"Timothy J. Coffin",party:"Independent"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 28 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Travis Corcoran",party:"Republican",status:"Incumbent"},
    {name:"Keith Erf",party:"Republican",status:"Incumbent"},
    {name:"David E. Erikson",party:"Democrat"},
    {name:"Benson H. Goodwin",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 29 — 2-year term (vote for up to 4)",does:"Votes on state laws and the state budget. Vote for up to four candidates.",candidates:[
    {name:"Joe Alexander Jr.",party:"Republican",status:"Incumbent"},
    {name:"Henry Giasson",party:"Republican",status:"Incumbent"},
    {name:"Sherri Reinfurt",party:"Republican",status:"Incumbent"},
    {name:"Shanun R. Carey",party:"Republican"},
    {name:"Christopher Calhoun",party:"Democrat"},
    {name:"Judi Lanza",party:"Democrat"},
    {name:"Karyn Battey",party:"Democrat"},
    {name:"Marie B. Morgan",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 33 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Peter R. Leishman",party:"Democrat",status:"Incumbent"},
    {name:"Jonah Wheeler",party:"Democrat",status:"Incumbent"},
    {name:"Kimberly Thomas",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 34 — 2-year term (vote for up to 3)",does:"Votes on state laws and the state budget. Vote for up to three candidates.",candidates:[
    {name:"Stephanie Grund",party:"Democrat",status:"Incumbent"},
    {name:"Daniel LeClerc",party:"Democrat",status:"Incumbent"},
    {name:"Daniel T. Veilleux",party:"Democrat",status:"Incumbent"},
    {name:"Jason Hennessey",party:"Republican"},
    {name:"Russ Hodgkins",party:"Republican"},
    {name:"Diane Layton",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 35 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Kat McGhee",party:"Democrat",status:"Incumbent"},
    {name:"Ben Ming",party:"Democrat"},
    {name:"Liz Barbour",party:"Republican",status:"Incumbent"},
    {name:"Jim Kelly",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 36 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Diane Pauer",party:"Republican",status:"Incumbent"},
    {name:"John W. Suiter",party:"Republican",status:"Incumbent"},
    {name:"Michael Pellerito",party:"Democrat"},
    {name:"Stephen Spratt",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 37 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Megan A. Murray",party:"Democrat",status:"Incumbent"},
    {name:"Michael E. Thornton",party:"Republican"},
    {name:"Daryl D'Angelo",party:"Independent"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 38 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Adam Haverstock",party:"Republican"},
    {name:"Ted Trost",party:"Republican"},
    {name:"Mahendra Bakshi",party:"Democrat"},
    {name:"Heidi Jakoby",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 39 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"William Infantine",party:"Republican"},
    {name:"Jon DiPietro",party:"Republican"},
    {name:"Ellen A. Boudreau",party:"Democrat"},
    {name:"Thomas Katsiantonis",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 41 — 2-year term (vote for up to 3)",does:"Votes on state laws and the state budget. Vote for up to three candidates.",candidates:[
    {name:"Lily Foss",party:"Democrat",status:"Incumbent"},
    {name:"Tom Stewart",party:"Democrat"},
    {name:"Bishwa Bahadur Shah",party:"Democrat"},
    {name:"Ryan Hebert",party:"Republican"},
    {name:"Joseph Skinner",party:"Republican"},
    {name:"Jason Hodgdon",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 44 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Ross Berry",party:"Republican",status:"Incumbent"},
    {name:"Lisa Mazur",party:"Republican",status:"Incumbent"},
    {name:"Chris Conroy",party:"Democrat"},
    {name:"Robert \"Bob\" Jones",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Hillsborough 45 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Jack B. Flanagan",party:"Republican",status:"Incumbent"},
    {name:"Jerry Roche",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 6 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Eric Turer",party:"Democrat",status:"Incumbent"},
    {name:"Allen Cook",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 10 — 2-year term (vote for up to 3)",does:"Votes on state laws and the state budget. Vote for up to three candidates.",candidates:[
    {name:"Ellen Read",party:"Democrat",status:"Incumbent"},
    {name:"Michael Cahill",party:"Democrat",status:"Incumbent"},
    {name:"Charlotte DiLorenzo",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 11 — 2-year term (vote for up to 4)",does:"Votes on state laws and the state budget. Vote for up to four candidates.",candidates:[
    {name:"Mark Paige",party:"Democrat",status:"Incumbent"},
    {name:"Julie D. Gilman",party:"Democrat",status:"Incumbent"},
    {name:"Enna Grazier",party:"Democrat"},
    {name:"Steven C. Jones",party:"Democrat"},
    {name:"Robert Goeman",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 12 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Zoe R. Manos",party:"Democrat",status:"Incumbent"},
    {name:"Allison Knab",party:"Democrat",status:"Incumbent"},
    {name:"Patrick Abrami",party:"Republican"},
    {name:"James Scamman",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 19 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Susan Porcelli",party:"Republican",status:"Incumbent"},
    {name:"Wendy Larson",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 21 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Anna Howard",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 22 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Rebecca Audet",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 23 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Jim Maggiore",party:"Democrat",status:"Incumbent"},
    {name:"Kirsten Larsen Schultz",party:"Third-party"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 24 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Dennis Malloy",party:"Democrat",status:"Incumbent"},
    {name:"Michael Moody",party:"Democrat"},
    {name:"Marilyn Page",party:"Republican"},
    {name:"Kevin Szmyd",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 26 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Buzz Scherr",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 27 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Gerald W.R. Ward",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 28 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Carrie Sorensen",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 29 — 2-year term (vote for up to 4)",does:"Votes on state laws and the state budget. Vote for up to four candidates.",candidates:[
    {name:"Nicholas Bridle",party:"Republican",status:"Incumbent"},
    {name:"Richard Wickson Jr.",party:"Republican"},
    {name:"Bruce Theriault",party:"Republican"},
    {name:"Kenneth Sheffert",party:"Republican"},
    {name:"Ward Galanis",party:"Democrat"},
    {name:"Rebecca LaPierre",party:"Democrat"},
    {name:"Molly McCoy",party:"Democrat"},
    {name:"Nathan Andrew Riggs",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 30 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Aboul Khan",party:"Republican",status:"Incumbent"},
    {name:"Jason A. Janvrin",party:"Republican"},
    {name:"Diana Labrecque Chapman",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 31 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Jess Edwards",party:"Republican",status:"Incumbent"},
    {name:"Terry Roy",party:"Republican",status:"Incumbent"},
    {name:"Peter Boudreau",party:"Democrat"},
    {name:"Yaz Safarzadeh",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 32 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Melissa Litchfield",party:"Republican",status:"Incumbent"},
    {name:"Kaley Dvorak",party:"Third-party"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 33 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Alexis Simpson",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 36 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"JD Bernardy",party:"Republican",status:"Incumbent"},
    {name:"Paul Bonzani",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 37 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Kate Cook",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 38 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Peggy Balboni",party:"Democrat",status:"Incumbent"},
    {name:"Paul Martino",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 39 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Barbara Ward",party:"Democrat"},
    {name:"Sue Polidura",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — Rockingham 40 — 2-year term (vote for 1)",does:"Votes on state laws and the state budget. Vote for one candidate.",candidates:[
    {name:"Linda McGrath",party:"Republican",status:"Incumbent"},
    {name:"Justin Packard",party:"Democrat"}
  ]}
];
