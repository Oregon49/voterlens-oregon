// VoterLens Utah large-county DRAFT ONLY — Nov 3, 2026 general election.
// DO NOT merge into assets/ballot-expansion.js without a sample-ballot check.
// Drafted Oct 28, 2026. Format matches ballot-expansion.js race objects:
// {group, office, does, candidates:[{name, party, status, bio}]}.
// County races only. City races are NOT duplicated here (Layton/Davis and
// St. George/Washington city guides live elsewhere in ballot-expansion.js).
// District council/school-board seats are district-only: a voter votes in only
// one district seat, even though all districts in the county are listed.
// "Unopposed" means only one candidate was found on the general ballot in the
// sources below; write-in candidates are NOT listed (Utah write-ins do not
// print on the ballot). Incumbent status is marked only where a source below
// confirms the candidate currently holds the office.
//
// SOURCES (see also per-county notes in the report):
// - Utah Lieutenant Governor 2026 candidate filings / Aug 28, 2026 certification
//   (vote.utah.gov) and county certification notices on utah.gov Public Notices.
// - Salt Lake County official 2026 general-election sample ballot (saltlakecounty.gov)
//   and Salt Lake County 2026 candidate list, via Wikipedia's 2026 Salt Lake County
//   elections / council pages (which cite the county list) and SLCo Dems 2026 list.
// - Davis County Clerk 2026 General Notice / certification (daviscountyutah.gov)
//   and Davis Journal primary coverage; BallotBrief Davis County page.
// - Utah County: Alpine-Highland-Lehi Tribune, "Utah County ballot carries 15-plus
//   races" (county races section); Provo.com Utah County ballot guide (offices NOT
//   on the ballot); Network of Utah Moderates Utah County voter guide.
// - Weber County Hive 2026 voter guide (stated source: Weber County official 2026
//   general ballot + Lt. Governor Aug 28, 2026 certification) and Ogdenite Weber
//   County coverage; Weber County 2026 Notice of Election (clerk, utah.gov notices).
// - Washington County: official publication ballot, Sept 2026 (washco.utah.gov) and
//   official county candidate list (utah.gov Public Notice file 1484587); county
//   conflict-of-interest roster for term-end dates; GoodParty school-board list.
// - Cache County: Cache County GOP nominating-convention minutes (Apr 11, 2026),
//   KVNU filing/convention coverage, and Cache County 2026 Notice of Election.
//
// COUNTYWIDE MEASURES (verified, but NOT race objects — add to a measures array
// on integration, do not paste here as a race):
// - Salt Lake County: $128,000,000 parks/open-space/trails general-obligation bond
//   (official SL County sample ballot; also reported by City Cast Salt Lake /
//   Notice Nearby). No countywide measure was verified for Utah, Davis, Weber,
//   Washington, or Cache counties. Washington County Props 3/4/5 in its publication
//   ballot are city measures (Santa Clara, Virgin, Washington City), not countywide.
//
// GAPS — omitted, NOT invented (full list in the handoff report):
// - Cache County Attorney: June 23 Republican primary was Dane Murray vs.
//   J. Brett Chambers; the primary winner / general-election field was NOT
//   verified in sources searched, so the race is omitted.
// - Cache County School Board (Districts 2, 4, 7): filing names only (Pulsipher,
//   Bagley, Rhodes); general field unverified, omitted.
// - Washington County Sheriff: official county candidate list shows only Johnny
//   Heppler (R); a Washington County Times Oct 5 interview calls Wayne Blevins a
//   "general election candidate" — conflict unresolved, Blevins omitted.
// - Salt Lake County Council At-Large A: Olghen Ocean Saintelus (Unaffiliated)
//   appeared on a signature-gathering list with 0 certified signatures and was not
//   found on the general sample excerpt; omitted pending a full sample check.
// - Salt Lake County local school boards (Granite, Jordan, Canyons, Murray, Salt
//   Lake City): many district-specific seats; not countywide, omitted.
// - Utah County State School Board District 11 (Nuttall vs. Peterson): a state
//   board seat, not a county school board; omitted from this county draft.
// - Offices NOT on the Nov 3, 2026 ballot in these counties (do not carry forward
//   from 2024): Salt Lake County Mayor (2024); Utah County Assessor, Recorder,
//   Surveyor, Treasurer (no 2026 filing per Provo.com); Washington County
//   Commission Seat C, Assessor, Recorder, Treasurer (terms end Dec 31, 2028);
//   Weber County Recorder and Treasurer (not in the 2026 ballot list); Davis
//   County Assessor, Recorder, Treasurer, Surveyor (not in the LG certification
//   excerpt — confirm against a full Davis sample ballot before publishing).
// - Davis County school-board unopposed status for Districts 5 and 7, Weber
//   school-board opponent status, and Washington school-board unopposed status
//   for Districts 4 and 6 rest on a single ballot listing each; confirm on a
//   full sample ballot before publishing.
const utahLargeCounties2026 = [
  // ---------------- Salt Lake County: 8 races, 17 candidates ----------------
  {group:"Salt Lake County — County offices",office:"Salt Lake County Council — At-Large A — 4-year term",does:"One of nine council seats, elected countywide. The council sets the county budget and county policy. Open seat — incumbent Laurie Stringham was eliminated at convention.",candidates:[
    {name:"Kathleen Anderson",party:"Republican"},
    {name:"Zach Robinson",party:"Democrat",bio:"Former Sandy City Council member."},
    {name:"Gregory Beglarian",party:"Constitution Party"},
    {name:"Maleah Bliss Caulford",party:"Forward"}
  ]},
  {group:"Salt Lake County — County offices",office:"Salt Lake County Council — District 1 — 4-year term",does:"District seat on the county council; only District 1 voters vote in this race.",candidates:[
    {name:"Jiro Johnson",party:"Democrat",status:"Incumbent",bio:"Attorney with the Salt Lake County public defender office."},
    {name:"Casey Poe",party:"Libertarian"}
  ]},
  {group:"Salt Lake County — County offices",office:"Salt Lake County Council — District 3 — 4-year term",does:"District seat on the county council; only District 3 voters vote in this race. Open seat — incumbent Aimee Winder Newton declined to run.",candidates:[
    {name:"Mike Bird",party:"Republican"},
    {name:"Luke Maynes",party:"Democrat"}
  ]},
  {group:"Salt Lake County — County offices",office:"Salt Lake County Council — District 5 — 4-year term",does:"District seat on the county council; only District 5 voters vote in this race. Open seat — incumbent Sheldon Stewart withdrew.",candidates:[
    {name:"Traci Crockett",party:"Republican"},
    {name:"Sara Cimmers",party:"Democrat"}
  ]},
  {group:"Salt Lake County — County offices",office:"Salt Lake County Auditor — 4-year term",does:"The county's chief accountant: prepares and administers accounting records for county funds, oversees audits of county departments, and regulates the budget.",candidates:[
    {name:"Chris Harding",party:"Republican",status:"Incumbent"},
    {name:"Ali Cloward",party:"Democrat",bio:"Certified Internal Auditor; accounting degrees from the University of Utah."}
  ]},
  {group:"Salt Lake County — County offices",office:"Salt Lake County Clerk — 4-year term",does:"Runs county elections and keeps county records, including birth, marriage, and death certificates.",candidates:[
    {name:"Lannie Chapman",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"Salt Lake County — County offices",office:"Salt Lake County District Attorney — 4-year term",does:"Chief prosecutor for Salt Lake County; decides felony charging and prosecutes county cases.",candidates:[
    {name:"Sim Gill",party:"Democrat",status:"Incumbent"},
    {name:"Kent Davis",party:"Republican",bio:"Attorney."}
  ]},
  {group:"Salt Lake County — County offices",office:"Salt Lake County Sheriff — 4-year term",does:"Runs law enforcement in unincorporated Salt Lake County, the county jail, court security, and search and rescue.",candidates:[
    {name:"Rosie Rivera",party:"Democrat",status:"Incumbent"},
    {name:"Shane Manwaring",party:"Republican"}
  ]},
  // ---------------- Utah County: 6 races, 12 candidates ----------------
  {group:"Utah County — County offices",office:"Utah County Commission — Seat A — 4-year term",does:"One of three commissioners, elected countywide; the commission is both the county's legislative and executive body. Open seat.",candidates:[
    {name:"Michelle Kaufusi",party:"Republican",bio:"Former Provo mayor."},
    {name:"Jeanne Marie Bowen",party:"Democrat"},
    {name:"Jacob D. Oaks",party:"Independent American"}
  ]},
  {group:"Utah County — County offices",office:"Utah County Commission — Seat B — 4-year term",does:"One of three commissioners, elected countywide. Open seat — incumbent Brandon Gordon stepped down.",candidates:[
    {name:"David M. Spencer",party:"Republican",bio:"Former Orem City Council member."},
    {name:"J. Allen",party:"Democrat"},
    {name:"David Hinckley",party:"Forward"}
  ]},
  {group:"Utah County — County offices",office:"Utah County Attorney — 4-year term",does:"Chief prosecutor for Utah County; also gives legal advice to county government.",candidates:[
    {name:"Jeff Gray",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Utah County — County offices",office:"Utah County Sheriff — 4-year term",does:"Policing in unincorporated Utah County and contracting cities, plus the county jail, court security, and search and rescue.",candidates:[
    {name:"Mike Smith",party:"Republican",status:"Incumbent",bio:"Former Pleasant Grove police chief; first elected sheriff in 2018."}
  ]},
  {group:"Utah County — County offices",office:"Utah County Auditor — 4-year term",does:"County budget officer and internal audit function: countywide financial administration, budget preparation, and checking county spending. Open seat — incumbent Rod Mann did not seek reelection.",candidates:[
    {name:"Gina Tanner",party:"Republican",bio:"Budget manager in the Utah County Auditor's Office; master's degree in accounting."},
    {name:"Hans V. Andersen",party:"Independent American"}
  ]},
  {group:"Utah County — County offices",office:"Utah County Clerk — 4-year term",does:"Runs Utah County elections and keeps county records. Open seat — incumbent Aaron Davidson lost the June Republican primary.",candidates:[
    {name:"Corey K. Astill",party:"Republican"},
    {name:"Russ J. Rampton",party:"Forward"}
  ]},
  // ---------------- Davis County: 10 races, 14 candidates ----------------
  {group:"Davis County — County offices",office:"Davis County Commission — Seat A — 4-year term",does:"One of three commissioners, elected countywide. Open seat — incumbent Bob Stevenson did not file for reelection and is running for Utah House District 16.",candidates:[
    {name:"Kendalyn Harris",party:"Republican",bio:"Former Bountiful mayor; served 12 years in Bountiful city government."}
  ]},
  {group:"Davis County — County offices",office:"Davis County Commission — Seat B — 4-year term",does:"One of three commissioners, elected countywide. Open seat — incumbent Lorene Kamalu lost the June Republican primary to Susan Lee.",candidates:[
    {name:"Susan Lee",party:"Republican",bio:"Former Kaysville City Council member."},
    {name:"Bret Millburn",party:"Unaffiliated",bio:"Former Davis County commissioner (2007–2018)."}
  ]},
  {group:"Davis County — County offices",office:"Davis County Attorney — 4-year term",does:"Chief prosecutor for Davis County; also gives legal advice to county government.",candidates:[
    {name:"Troy Rawlings",party:"Republican",status:"Incumbent",bio:"County Attorney since 2007; previously a criminal defense attorney."}
  ]},
  {group:"Davis County — County offices",office:"Davis County Controller — 4-year term",does:"Independent financial controller for the county: accounting and checks on county spending.",candidates:[
    {name:"Scott Parke",party:"Republican",bio:"Has served as Davis County Controller since July 2025, per his campaign site."},
    {name:"Stephanie Wayment",party:"Democrat"}
  ]},
  {group:"Davis County — County offices",office:"Davis County Clerk — 4-year term",does:"Runs Davis County elections and keeps county records.",candidates:[
    {name:"Brian McKenzie",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Davis County — County offices",office:"Davis County Sheriff — 4-year term",does:"Policing in unincorporated Davis County and contracting cities, plus the county jail and court security.",candidates:[
    {name:"Jon Atkin",party:"Republican",bio:"Law-enforcement officer and supervisor; captain in the Utah Air National Guard, per his campaign site."}
  ]},
  {group:"Davis County — School board",office:"Davis School Board — District 3 — 4-year term",does:"District seat on the Davis School Board; only District 3 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Julie Powell"},
    {name:"Alison R. Dunn"}
  ]},
  {group:"Davis County — School board",office:"Davis School Board — District 5 — 4-year term",does:"District seat on the Davis School Board; only District 5 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Michelle Barber"}
  ]},
  {group:"Davis County — School board",office:"Davis School Board — District 6 — 4-year term",does:"District seat on the Davis School Board; only District 6 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Jane Neal"},
    {name:"Kristen Hogan"}
  ]},
  {group:"Davis County — School board",office:"Davis School Board — District 7 — 4-year term",does:"District seat on the Davis School Board; only District 7 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Emily Price"}
  ]},
  // ---------------- Weber County: 14 races, 18 candidates ----------------
  {group:"Weber County — County offices",office:"Weber County Commission — Seat A — 4-year term",does:"One of three commissioners, elected countywide; the commission oversees county government in both legislative and administrative roles.",candidates:[
    {name:"Duane D. Kearsley",party:"Republican"},
    {name:"Alvin Thurgood",party:"Democrat"},
    {name:"Gary C. New",party:"Forward"}
  ]},
  {group:"Weber County — County offices",office:"Weber County Commission — Seat B — 4-year term",does:"One of three commissioners, elected countywide. Open seat — incumbent Sharon Bolos lost the June Republican primary to Jon Beesley.",candidates:[
    {name:"Jon D. Beesley",party:"Republican",bio:"Former Plain City mayor."}
  ]},
  {group:"Weber County — County offices",office:"Weber County Assessor — special election, remainder of term",does:"Values property for taxation. This is a special election to fill the remainder of the term after the prior assessor resigned; the winner was appointed interim assessor in January 2025.",candidates:[
    {name:"Jared L. Preisler",party:"Republican",status:"Incumbent",bio:"Appointed interim county assessor in January 2025."}
  ]},
  {group:"Weber County — County offices",office:"Weber County Attorney — 4-year term",does:"Chief prosecutor for Weber County; also gives legal advice to county government.",candidates:[
    {name:"Chris F. Allred",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Weber County — County offices",office:"Weber County Clerk/Auditor — 4-year term",does:"Combined clerk/auditor office: runs Weber County elections and keeps county financial records.",candidates:[
    {name:"Ricky Hatch",party:"Republican",status:"Incumbent",bio:"Weber County Clerk/Auditor since 2011."}
  ]},
  {group:"Weber County — County offices",office:"Weber County Sheriff — 4-year term",does:"Policing in unincorporated Weber County and contracting cities, plus the county jail and court security.",candidates:[
    {name:"Ryan Arbon",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Weber County — School board",office:"Ogden School Board — District 2 — 4-year term",does:"District seat on the Ogden School Board; only District 2 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Stacy Bernal"}
  ]},
  {group:"Weber County — School board",office:"Ogden School Board — District 4 — 4-year term",does:"District seat on the Ogden School Board; only District 4 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Amber Allred"}
  ]},
  {group:"Weber County — School board",office:"Ogden School Board — District 6 — 4-year term",does:"District seat on the Ogden School Board; only District 6 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Jamie Nunley"},
    {name:"Zach Thomas"}
  ]},
  {group:"Weber County — School board",office:"Ogden School Board — District 7 — 4-year term",does:"District seat on the Ogden School Board; only District 7 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Oscar L. Mata"}
  ]},
  {group:"Weber County — School board",office:"Weber School Board — District 1 — 4-year term",does:"District seat on the Weber School Board; only District 1 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Kelly Larson"}
  ]},
  {group:"Weber County — School board",office:"Weber School Board — District 2 — 4-year term",does:"District seat on the Weber School Board; only District 2 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Jan Burrell"},
    {name:"Jodi B. Kennedy"}
  ]},
  {group:"Weber County — School board",office:"Weber School Board — District 3 — 4-year term",does:"District seat on the Weber School Board; only District 3 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Katie Wahlquist"}
  ]},
  {group:"Weber County — School board",office:"Weber School Board — District 6 — 4-year term",does:"District seat on the Weber School Board; only District 6 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Karen L. Miller"}
  ]},
  // ---------------- Washington County: 9 races, 15 candidates ----------------
  {group:"Washington County — County offices",office:"Washington County Commission — Seat A — 4-year term",does:"One of three commissioners, elected countywide.",candidates:[
    {name:"Gil Almquist",party:"Republican",status:"Incumbent",bio:"Former St. George City Council member; landscaping business owner."},
    {name:"Gail Koske",party:"Democrat"}
  ]},
  {group:"Washington County — County offices",office:"Washington County Commission — Seat B — 4-year term",does:"One of three commissioners, elected countywide. Open seat — incumbent Victor Iverson lost the June Republican primary to Troy Belliston.",candidates:[
    {name:"Troy G. Belliston",party:"Republican",bio:"Washington City Council member."},
    {name:"Sarah N. Anderson",party:"Democrat"},
    {name:"Kristin N. Isham",party:"Constitution Party"}
  ]},
  {group:"Washington County — County offices",office:"Washington County Attorney — 4-year term",does:"Chief prosecutor for Washington County; also gives legal advice to county government.",candidates:[
    {name:"Jerry D. Jaeger",party:"Republican",status:"Incumbent",bio:"Filled the office mid-term; term ends December 31, 2026."},
    {name:"Edward Flint",party:"Democrat"}
  ]},
  {group:"Washington County — County offices",office:"Washington County Clerk/Auditor — 4-year term",does:"Combined clerk/auditor office: runs Washington County elections and keeps county financial records.",candidates:[
    {name:"Ryan Sullivan",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Washington County — County offices",office:"Washington County Sheriff — 4-year term",does:"Policing in unincorporated Washington County, plus the county jail and court security. Open seat — incumbent Nate Brooksby's term ends December 31, 2026.",candidates:[
    {name:"Johnny Heppler",party:"Republican"}
  ]},
  {group:"Washington County — School board",office:"Washington County School Board — District 4 — 4-year term",does:"District seat on the Washington County School Board; only District 4 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"LaRene Cox",status:"Incumbent"}
  ]},
  {group:"Washington County — School board",office:"Washington County School Board — District 5 — 4-year term",does:"District seat on the Washington County School Board; only District 5 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"David B. Stirland",status:"Incumbent"},
    {name:"Dan C. Zaleski"}
  ]},
  {group:"Washington County — School board",office:"Washington County School Board — District 6 — 4-year term",does:"District seat on the Washington County School Board; only District 6 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"Burke Staheli",status:"Incumbent"}
  ]},
  {group:"Washington County — School board",office:"Washington County School Board — District 7 — 4-year term",does:"District seat on the Washington County School Board; only District 7 voters vote in this race. School board races are nonpartisan.",candidates:[
    {name:"N. Craig Hammer",status:"Incumbent"},
    {name:"Kristyn Decker"}
  ]},
  // ---------------- Cache County: 8 races, 10 candidates ----------------
  // County Attorney omitted — see header gap list (primary winner unverified).
  {group:"Cache County — County offices",office:"Cache County Executive — 4-year term",does:"Chief executive of Cache County government, elected countywide.",candidates:[
    {name:"N. George Daines",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Cache County — County offices",office:"Cache County Clerk — 4-year term",does:"Runs Cache County elections and keeps county records.",candidates:[
    {name:"Bryson Behm",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Cache County — County offices",office:"Cache County Auditor — 4-year term",does:"County budget officer and internal audit function.",candidates:[
    {name:"Matthew Funk",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Cache County — County offices",office:"Cache County Sheriff — 4-year term",does:"Policing in unincorporated Cache County, plus the county jail and court security.",candidates:[
    {name:"D. Chad Jensen",party:"Republican",status:"Incumbent"}
  ]},
  {group:"Cache County — County offices",office:"Cache County Council — Logan District 2 — 4-year term",does:"District seat on the Cache County Council; only Logan District 2 voters vote in this race. No opposing candidate was verified in sources searched — confirm on a sample ballot.",candidates:[
    {name:"JoAnn Bennett",party:"Republican",status:"Incumbent",bio:"Appointed interim Logan District 2 council member in January 2026."}
  ]},
  {group:"Cache County — County offices",office:"Cache County Council — Logan District 3 — 4-year term",does:"District seat on the Cache County Council; only Logan District 3 voters vote in this race.",candidates:[
    {name:"Sandi R. Goodlander",party:"Republican",status:"Incumbent",bio:"Cache County Council chair."},
    {name:"Mark Nafziger",party:"Democrat"}
  ]},
  {group:"Cache County — County offices",office:"Cache County Council — Northeast District 5 — 4-year term",does:"District seat on the Cache County Council; only Northeast District 5 voters vote in this race.",candidates:[
    {name:"Mark R. Hurd",party:"Republican",status:"Incumbent"},
    {name:"Lizette Villegas",party:"Democrat"}
  ]},
  {group:"Cache County — County offices",office:"Cache County Council — Southeast District 7 — 4-year term",does:"District seat on the Cache County Council; only Southeast District 7 voters vote in this race. No opposing candidate was verified in sources searched — confirm on a sample ballot.",candidates:[
    {name:"Kathryn A. Beus",party:"Republican",status:"Incumbent",bio:"Cache County Council vice chair."}
  ]}
];
