// Maricopa County, Arizona — STAGE 2 DRAFT (UNPUBLISHED — DO NOT DEPLOY)
// Nov 3, 2026 general election. Countywide and precinct/district races only;
// city races (including the existing Phoenix city guide) are NOT duplicated here.
// Format matches assets/ballot-expansion.js (group / office / does /
// candidates: name, party, status, bio). To integrate: append these race
// entries to the Arizona section's races array — do NOT overwrite existing races.
//
// SOURCES USED (accessed Oct 28, 2026):
// - Ballotpedia, Municipal elections in Maricopa County, Arizona (2026):
//   https://ballotpedia.org/Municipal_elections_in_Maricopa_County,_Arizona_(2026)
//   (general-election candidate tables for Clerk, Constable, Justice of the
//   Peace, Community College District, Special Healthcare District, and
//   Superior Court retentions; primary results July 21, 2026)
// - Maricopa County Elections, 2026 General Election dates:
//   https://elections.maricopa.gov/voting/election-calendar.html
// - Ballotpedia, Maricopa County Proposition 413 (November 2026):
//   https://ballotpedia.org/Maricopa_County,_Arizona,_Proposition_413,_Renew_Jail_Funding_Sales_Tax_Measure_(November_2026)
// - Maricopa County 2026 General Election Publicity Pamphlet (county version,
//   Proposition 413 ballot format):
//   https://elections.maricopa.gov/asset/jcr:5af11871-7e96-4ad1-a13a-5492f096c005/2026%20General%20Election%20Publicity%20Pamphlet%20-%20Maricopa%20County%20-%20Website%20Version.pdf
// - Arizona Republic, Prop. 413 explainer (Oct 17, 2026):
//   https://www.azcentral.com/story/news/metro-phoenix/2026/10/17/prop-413-asks-maricopa-county-voters-to-extend-sales-tax-for-jails/92273201007/
// - Arizona Republic, Arizona judges on the ballot / retention (Oct 22, 2026):
//   https://www.azcentral.com/story/news/politics/elections/2026/10/22/arizona-ballot-judges-retention/92373889007/
//   (48 Maricopa County Superior Court judges on the retention ballot)
// - Arizona Commission on Judicial Performance Review, 2026 reports:
//   https://jpr.azcourts.gov/Judicial-Performance-Reports/2026-Judicial-Performance-Reports/2026-ALL-Reports
// - Clerk race background: Arizona Ballot Guide, Maricopa County Clerk:
//   https://arizonaballotguide.com/races/maricopa-county-clerk-superior-court
//   (Clerk is a 4-year term; both nominees ran unopposed in the July 21, 2026
//   primary); ASU State Press, Sept 10, 2026 (Matta, 19, ASU philosophy
//   student); Decent Ballot Maricopa guide (Dial: state representative
//   2011-2015, state senator 2015-2017, commercial real estate agent).
// - Maricopa County general-election candidate Statements of Interest
//   (community college / healthcare board filings, party shown as N/A):
//   https://elections.maricopa.gov/asset/jcr:1f7b5229-8309-4d2d-88b2-4f5b14307553/2026%20General%20Candidate%20Statements%20of%20Interest%204.9.2025.pdf
// - Blue Voter Guide sample ballot, Mesa, AZ, Nov 3, 2026 (cross-check of
//   retention names): https://bluevoterguide.org/view-ballot?bid20=20155a18f0a2077d9eb1526571edc3fdc3
// - Arizona Secretary of State candidate portal (apps.arizona.vote) is a
//   JavaScript app whose candidate table could not be read as plain text in
//   this run; confirm every race against a Maricopa County sample ballot
//   (BeBallotReady.Vote) before any publish.
//
// GAP LIST — READ BEFORE USE (these are NOT in this draft):
// - Board of Supervisors, Sheriff, County Attorney, Assessor, Recorder,
//   Treasurer, and County Superintendent of Schools are NOT on the Nov 3,
//   2026 Maricopa County ballot. Ballotpedia's 2026 county page lists only
//   clerk, constables, healthcare district, community college district,
//   justices of the peace, and superior court judges. The names for
//   Supervisors/Sheriff/Attorney/etc. circulating in an Arizona counties
//   guide (azcounties.org PDF) are from the 2024 general election, NOT 2026
//   — do NOT carry those 2024 names into a 2026 guide. Those offices were
//   last elected in 2024 and are next due in 2028 (verify against the
//   county's 2028 calendar before stating a year in published copy).
// - Statewide/appellate retentions are NOT in this file: Arizona Supreme
//   Court Justice John Lopez IV and the 8 Court of Appeals Division I judges
//   are on Maricopa voters' ballots but belong in a statewide guide, not a
//   county file. This file covers only Maricopa County Superior Court.
// - Retention count: early JPR review material mentioned 52-54 Maricopa
//   judges; the final Ballotpedia general-election table lists 48, matching
//   the Arizona Republic's count of 48. This draft uses 48. Ballotpedia
//   notes Mark H. Brain and Susanna Pineda did not file for retention and
//   are therefore excluded.
// - Bios: only the two Clerk candidates have short verified bios below.
//   Every Justice of the Peace, Constable, Community College, Healthcare
//   District, and retention entry has bio "" because no neutral, verified
//   bio was confirmed in this run — do NOT fill these from campaign sites
//   without a fresh verification pass.
// - Write-ins in the Ballotpedia general tables, included as listed but
//   requiring a sample-ballot check before publish: Justice of the Peace,
//   Canyon Trails — Christopher Sumner (Republican, write-in); Constable,
//   El Centro — Reuben Macias (Independent, write-in).
// - Community College District 3: earlier Statements of Interest also
//   listed Marie Sullivan and Derek McClintock, who do not appear in
//   Ballotpedia's general-election table and are omitted here.
// - Precinct vs. District labels are used exactly as Ballotpedia lists
//   them (e.g. "Agua Fria Precinct" vs. "Arrowhead District"); the county
//   has renamed/consolidated some precincts since 2024, so older precinct
//   names (Dreamy Draw, Highland, Maryvale, Moon Valley, North Mesa) that
//   appear in 2024 material do NOT appear in the 2026 general tables and
//   are omitted.
// - School-district, fire-district, EVIT, and Western Maricopa Education
//   Center races, and all city/town races and measures, are out of scope
//   for this countywide draft and are omitted (a voter sees only the
//   districts covering their address).
// - Candidate order was not verified against the official ballot.
// - Proposition 413 is represented below as a Yes/No race-like entry so it
//   fits this file's array format; on the real ballot it is a measure, not
//   a candidate race. Its 20-year duration comes from Ballotpedia / the
//   Arizona Republic, not from the short ballot title itself.
//
// DATE: Oct 28, 2026. UNPUBLISHED DRAFT — DO NOT DEPLOY.
const maricopaCountyStage2Draft = [
  {group:"Maricopa County",office:"Clerk of the Superior Court — 4-year term",does:"Keeps the Superior Court's records, processes filings and court-ordered payments, and supports jury and probate administration; the clerk does not decide cases.",candidates:[
    {name:"Sebastian Matta",party:"Democrat",bio:"Arizona State University philosophy student, age 19; won the Democratic nomination unopposed in the July 21, 2026 primary."},
    {name:"Jeff Dial",party:"Republican",bio:"Former Arizona state representative (2011-2015) and state senator (2015-2017); commercial real estate agent. Won the Republican nomination unopposed in the July 21, 2026 primary."}
  ]},
  {group:"Maricopa County",office:"Proposition 413 — County jail facilities sales tax (measure)",does:"A Yes vote renews the county's 0.2% (one-fifth of one cent) jail-facilities sales tax for 20 years; a No vote rejects it.",candidates:[
    {name:"Yes",party:"",bio:"Approves a sales tax of one-fifth of one cent ($0.002) for county jail facilities and programs, the same rate as the existing tax expiring in March 2027."},
    {name:"No",party:"",bio:"Rejects the one-fifth of one cent ($0.002) sales tax for jail facilities and programs."}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — Agua Fria Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Lupe Contreras",party:"Democrat",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — Arrowhead District",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this district.",candidates:[
    {name:"Craig Wismer",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — Canyon Trails Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Christopher Sumner",party:"Republican",status:"Write-in",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — East Mesa District",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this district.",candidates:[
    {name:"Fred Arnett",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — El Centro Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Jennifer Hernandez Sama",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — Encanto Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Deborah Begay",party:"Democrat",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — Hassayampa District",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this district.",candidates:[
    {name:"Danielle Blake",party:"Republican",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — Ironwood District",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this district.",candidates:[
    {name:"Lori Burkhardt",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — Kyrene Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Sharron Sauls",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — Manistee Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Lizbeth Feria",party:"Republican",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — McDowell Mountain Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Michele Reagan",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — North Valley Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Desarae Tucker",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — San Marcos District",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this district.",candidates:[
    {name:"Jennifer Jermaine",party:"Democrat",status:"Incumbent",bio:""},
    {name:"Javan Daniel Mesnard",party:"Republican",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — South Mountain Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Rebecca Rios",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — University Lakes District",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this district.",candidates:[
    {name:"Tyler Kissell",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — West McDowell Precinct",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this precinct.",candidates:[
    {name:"Teresa Lopez",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — West Mesa District",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this district.",candidates:[
    {name:"Elaissia Sears",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Justice of the Peace",office:"Justice of the Peace — White Tank District",does:"Hears small civil cases, misdemeanors, traffic cases, and preliminary criminal matters in the justice court for this district.",candidates:[
    {name:"Heidi Owens",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — Agua Fria Precinct",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this precinct.",candidates:[
    {name:"Michael Flores",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — Arrowhead District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Darren Emfinger",party:"Republican",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — Canyon Trails District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Jeremiah Schultz",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — East Mesa District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Luke Thompson",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — El Centro Precinct",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this precinct.",candidates:[
    {name:"Darlene Martinez",party:"Democrat",status:"Incumbent",bio:""},
    {name:"Reuben Macias",party:"Independent",status:"Write-in",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — Encanto Precinct",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this precinct.",candidates:[
    {name:"Maria Ligocki-Russell",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — Hassayampa District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Scott Blake",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — Ironwood District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Dan Birchfield",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — Kyrene Precinct",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this precinct.",candidates:[
    {name:"Bridget Bellavigna",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — Manistee Precinct",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this precinct.",candidates:[
    {name:"April Flores",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — McDowell Mountain Precinct",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this precinct.",candidates:[
    {name:"Dan Diaz",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — North Valley Precinct",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this precinct.",candidates:[
    {name:"Mike Rowe",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — San Marcos District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Nathan Wallace",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — South Mountain",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this area.",candidates:[
    {name:"Mahogany Kennedy",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — University Lakes District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Karyn Lathan",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — West McDowell Precinct",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this precinct.",candidates:[
    {name:"Byron Rhymes Jr.",party:"Democrat",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — West Mesa District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Brandon Giles",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Maricopa County — Constable",office:"Constable — White Tank District",does:"Serves court papers, executes court orders, and carries out other duties assigned by the justice court in this district.",candidates:[
    {name:"Steven Conner",party:"Republican",bio:""}
  ]},
  {group:"Maricopa County",office:"Community College District Governing Board — At-Large",does:"Sets policy, budgets, and oversight for the Maricopa County community college system.",candidates:[
    {name:"John Crow",party:"Nonpartisan",bio:""},
    {name:"Judy Schwiebert",party:"Nonpartisan",bio:""}
  ]},
  {group:"Maricopa County",office:"Community College District Governing Board — District 3",does:"Sets policy, budgets, and oversight for the Maricopa County community college system.",candidates:[
    {name:"William Sandweg",party:"Nonpartisan",bio:""},
    {name:"Susan Winder",party:"Nonpartisan",bio:""}
  ]},
  {group:"Maricopa County",office:"Community College District Governing Board — District 4",does:"Sets policy, budgets, and oversight for the Maricopa County community college system.",candidates:[
    {name:"Donna Davis",party:"Nonpartisan",status:"Incumbent",bio:""},
    {name:"Ryan Caracciolo",party:"Nonpartisan",bio:""},
    {name:"Jack Hastings",party:"Nonpartisan",bio:""}
  ]},
  {group:"Maricopa County",office:"Special Healthcare District Board — District 3",does:"Serves on the board that governs the county's special health-care district.",candidates:[
    {name:"Kelly Barr",party:"Nonpartisan",status:"Incumbent",bio:""},
    {name:"Angel Algarin",party:"Nonpartisan",bio:""}
  ]},
  {group:"Maricopa County",office:"Special Healthcare District Board — District 4",does:"Serves on the board that governs the county's special health-care district.",candidates:[
    {name:"Woody Thomas",party:"Nonpartisan",status:"Incumbent",bio:""},
    {name:"Jolynn Herber",party:"Nonpartisan",bio:""}
  ]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Amy Kalman",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Aryeh Schwartz",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Bradley Astrowsky",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Cassie Woo",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Charlene Jackson",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Colleen O'Donnell-Smith",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Daniel Martin",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Danielle J. Viola",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Dewain Fox",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Frank Moskowitz",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Geoffrey Fish",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Gregory Como",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Jay Polk",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Jeffrey Rueter",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Jennifer Green",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Jennifer Ryan-Touhill",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Jillian Francis",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"John Blanchard",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Joseph Kiefer",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Joseph Kreamer",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Joseph C. Welty",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Joshua Rogers",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Julie Mata",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Katherine Cooper",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Kerstin LeMaire",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Kristin Culbertson",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Lauren Guyton",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Marischa Gilla",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Marvin Davis",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Max-Henri Covil",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Melissa Iyer Julian",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Melissa Zabor",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Melody Harmon",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Michael Blair",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Michael J. Herrod",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Michael Rassas",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Michelle Carson",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Monica Edelstein",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Paula Williams",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Randall Warner",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Robert Brooks",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Ronee Korbin Steiner",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Roy Whitehead",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Sam Myers",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Steven McCarthy",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Sunita Krishna Cairo",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"Suzanne Nicholls",party:"Nonpartisan",bio:""}]},
  {group:"Maricopa County — Judicial retentions",office:"Superior Court Judge — Retention",does:"Retention vote: vote Yes to keep the judge in office, No to remove them.",candidates:[{name:"William Wingard",party:"Nonpartisan",bio:""}]}
];
