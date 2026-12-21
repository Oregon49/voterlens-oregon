// DRAFT ONLY — New Hampshire county offices on the November 3, 2026 general-election ballot.
// DO NOT merge into assets/ballot-expansion.js without the parent agent's explicit go-ahead.
// This draft covers the COUNTY layer only (sheriff, county attorney, treasurer, register of
// deeds, register of probate, county commissioners). It does NOT duplicate the statewide
// ballot questions, including Question 1 (CACR 13), which proposes eliminating the office
// of register of probate. Register of Probate races below are on the Nov 3, 2026 ballot
// regardless of that question's outcome.
//
// Verification date: October 28, 2026.
//
// SOURCES
// - NH Secretary of State, sample ballots: https://www.sos.nh.gov/elections/sample-ballots
// - NH Secretary of State, 2026 election details: https://www.sos.nh.gov/2026-election-details
// - RSA 653:1 (terms and commissioner stagger): https://law.justia.com/codes/new-hampshire/title-lxiii/chapter-653/section-653-1/
// - RSA 662:4 (commissioner district maps): https://law.justia.com/codes/new-hampshire/2017/title-lxiii/chapter-662/section-662-4/
// - The Ballot Brief, 2026 county office candidates: https://theballotbrief.com/candidates/county-and-local
//   (cites the NH Secretary of State's September 17, 2026 general-election candidate list;
//   used as the independent reproduction, never as the sole source where a sample ballot
//   was obtainable. The Ballot Brief notes its own pages are AI-researched and may err.)
// - The Ballot Brief county pages: Belknap, Carroll, Cheshire, Grafton
//   (https://theballotbrief.com/state/new-hampshire/<county>-county)
// - Official-format sample ballots read in full (both sides where applicable):
//   Brookfield (Carroll), Keene Ward 3 (Cheshire), Ashland (Grafton), Hopkinton and
//   Allenstown (Merrimack), Dover Ward 3 (Strafford), and the Hillsborough town ballot
//   for House Districts 29/44 (backblaze mirror of the official ballot).
// - Londonderry general-election candidate list (Rockingham):
//   https://townunderground.com/?p=12989
// - Hillsborough: Sway District 1 race page (Pappas vs Cetoute);
//   Hudson Times Sept 8, 2026 primary results (party mapping + Fredette/Dutzy pairing);
//   Nashua Democrats 2026 candidates page (Democratic county slate);
//   Manchester GOP elected-officials page (Hogan, Coughlin incumbency);
//   Manchester Ink Link (Newcomb chosen by the county delegation, March 2025).
// - Sullivan: GoodParty.org county pages (commissioner Districts 1-2; Register of Deeds).
// - Strafford: GoodParty.org sheriff page (Mone incumbency/term).
//
// CONVENTIONS
// - party "Democrat / Republican" means the candidate's name appears under BOTH party
//   lines on the general-election ballot (cross-nominated / cross-filed), as shown by a
//   sample ballot listing the name twice or by the SOS candidate list as reproduced by
//   The Ballot Brief. It is not a claim about the candidate's party registration.
// - "Incumbent" is marked ONLY where a source verified it (see GAPS for the rest).
// - County-wide offices (sheriff, county attorney, treasurer, register of deeds,
//   register of probate) carry 2-year terms under RSA 653:1 V, EXCEPT Rockingham County,
//   where the 2022 cohort serves 4-year terms and is up again in 2026, and Coos County,
//   where the 2024 cohort serves 4-year terms and is NOT up until 2028.
// - County commissioner terms: Hillsborough and Strafford elect commissioners at every
//   general election (2-year terms). In the staggered counties (Belknap, Carroll,
//   Cheshire, Coos, Grafton, Merrimack, Rockingham, Sullivan), each 2026 commissioner
//   race is for either a 2-year or a 4-year term under the RSA 653:1 VI rotation, and
//   the term length for each specific 2026 race was NOT verified, so it is omitted from
//   the office string rather than guessed.
// - Commissioner voting rule: in Carroll and Sullivan counties, ALL county voters vote
//   in every commissioner-district race (RSA 653:1 VI(b), (e)); the winner must live in
//   the district. In the other counties, only voters who live in the district vote in
//   that district's race. Each commissioner entry's "does" notes which rule applies.
// - No bios are included: none were verified to a neutral, factual one-liner standard.
//
// GAPS — READ BEFORE ANY PUBLICATION
// 1. Belknap: no Belknap sample-ballot text could be fetched (Alton PDF fetch failed),
//    so the slate rests on The Ballot Brief citing the SOS Sept 17, 2026 candidate list.
//    Commissioner term lengths unverified.
// 2. Carroll: the ballot shows THREE commissioner races (Districts 1, 2, 3), although
//    the RSA 653:1 VI(b) stagger predicts only two districts up per cycle. The District 1
//    race is included because it is on the official-format Brookfield ballot; the cause
//    (vacancy / unexpired term) is unverified. Commissioner term lengths unverified.
// 3. Cheshire: commissioner term lengths unverified.
// 4. Coos: incumbency for Theberge and Gorman unverified; District 2 assumed not on the
//    ballot per the stagger, not confirmed by a ballot; no Coos sample ballot obtained.
//    County-wide offices are DELIBERATELY excluded: 4-year terms from the 2024 election
//    run to 2028 (RSA 653:1 V). Do not carry forward 2024 officeholders as candidates.
// 5. Grafton: commissioner term lengths unverified; Modjeska incumbency unverified.
// 6. Hillsborough: Radhakrishnan's party (Democrat) is inferred from her prior Democratic
//    state-representative service and her pairing against the Republican incumbent, not
//    from a direct 2026 party-column read. District 2 is treated as an open seat because
//    sitting commissioner Michael Soucy is not a candidate in either party's primary
//    (Fredette won the Republican primary, Dutzy the Democratic primary, in Hudson);
//    no direct statement of Soucy not seeking re-election was found. Crowell's campaign
//    copy about "my first term" refers to a PRIOR term as register; Hogan is treated as
//    the incumbent per the Manchester GOP current-officials list. Newcomb's both-lines
//    status is inferred from his name appearing twice on the sample ballot.
// 7. Merrimack: commissioner races are OMITTED. Two districts are expected up under the
//    stagger, but no Merrimack ballot showing a commissioner race was obtained
//    (Hopkinton and Allenstown ballots show none). Treasurer Donnelly's party
//    (Democrat) is inferred from her 2024 Democratic candidacy, not from a 2026
//    party-column read. All Merrimack incumbency unverified. Merrimack parties for the
//    other four offices were read from the Hopkinton ballot's Other/Democratic/
//    Republican column order.
// 8. Rockingham: the second commissioner district up in 2026 (besides Tombarello's
//    District 3) is OMITTED — its candidates could not be verified. Commissioner term
//    lengths unverified. Spelling variant: the general-election source spells the
//    treasurer candidate "Priestly"; primary coverage spells him "Priestley" — verify
//    against the ballot before publication.
// 9. Strafford: Maglaras's commissioner district number is unverified (the Dover ballot
//    prints no district number); any other commissioner-district races are unverified
//    (Rochester ballot not obtained). Incumbency unverified for all Strafford offices
//    except Sheriff (Mone).
// 10. Sullivan: Sheriff, County Attorney, Treasurer, and Register of Probate are
//    OMITTED — no 2026 source confirming their candidates was found. Current officers
//    (Sheriff Almstrom, Attorney Hilliard, Treasurer Sanderson) were deliberately NOT
//    carried forward as candidates. Commissioner District 2 lists "Ben Nelson" (R)
//    against District 1's "Benjamin Nelson" (D) — a name collision to verify.
//    Commissioner term lengths unverified.
// 11. Districts NOT listed for a staggered county are the districts whose terms do not
//    expire in 2026 under RSA 653:1 VI (Belknap D3, Cheshire D3, Coos D2, Grafton D2,
//    Sullivan D3). If any of those seats is vacant, a race could exist that this draft
//    misses — verify against the SOS candidate list before publication.

const NH_COUNTIES_DRAFT = [
  // ============================== BELKNAP ==============================
  {group:"Belknap County",office:"Sheriff — 2-year term",does:"Leads the county sheriff's office, which handles court security, prisoner transport, and service of court papers.",candidates:[{name:"Bill Wright",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Belknap County",office:"County Attorney — 2-year term",does:"The county's chief prosecutor; decides which criminal cases the county brings to court.",candidates:[{name:"Keith Gerard Cormier",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Belknap County",office:"County Treasurer — 2-year term",does:"Manages the county's money: receives, holds, and pays out county funds.",candidates:[{name:"Jason Sproul",party:"Democrat"},{name:"Travis J. O'Hara",party:"Republican"}]},
  {group:"Belknap County",office:"Register of Deeds — 2-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Laura Lapointe",party:"Republican",status:"Incumbent"},{name:"Maureen Baxley",party:"Democrat"}]},
  {group:"Belknap County",office:"Register of Probate — 2-year term",does:"Keeps probate court records for wills, estates, guardianships, and adoptions.",candidates:[{name:"Ruth Larson",party:"Democrat"},{name:"Krystie Sullivan",party:"Republican"}]},
  {group:"Belknap County",office:"County Commissioner, District 1",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Peter John Spanos",party:"Republican",status:"Incumbent"}]},
  {group:"Belknap County",office:"County Commissioner, District 2",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Glen A. Waring",party:"Republican",status:"Incumbent"}]},
  // ============================== CARROLL ==============================
  {group:"Carroll County",office:"Sheriff — 2-year term",does:"Leads the county sheriff's office, which handles court security, prisoner transport, and service of court papers.",candidates:[{name:"Domenic M. Richardi",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Carroll County",office:"County Attorney — 2-year term",does:"The county's chief prosecutor; decides which criminal cases the county brings to court.",candidates:[{name:"Keith D. Blair",party:"Republican",status:"Incumbent"}]},
  {group:"Carroll County",office:"County Treasurer — 2-year term",does:"Manages the county's money: receives, holds, and pays out county funds.",candidates:[{name:"Matt Sawyer, Jr.",party:"Republican",status:"Incumbent"}]},
  {group:"Carroll County",office:"Register of Deeds — 2-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Karen I. Rines",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Carroll County",office:"Register of Probate — 2-year term",does:"Keeps probate court records for wills, estates, guardianships, and adoptions.",candidates:[{name:"Steve Woodcock",party:"Democrat"},{name:"Brett I. Williams",party:"Republican"}]},
  {group:"Carroll County",office:"County Commissioner, District 1",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Voters across the whole county vote in this race; the winner must live in the district.",candidates:[{name:"Wharton Sinkler",party:"Democrat"},{name:"Gene G. Chandler",party:"Republican",status:"Incumbent"}]},
  {group:"Carroll County",office:"County Commissioner, District 2",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Voters across the whole county vote in this race; the winner must live in the district.",candidates:[{name:"Tom Randell",party:"Democrat"},{name:"Chuck McGee",party:"Republican",status:"Incumbent"}]},
  {group:"Carroll County",office:"County Commissioner, District 3",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Voters across the whole county vote in this race; the winner must live in the district.",candidates:[{name:"Michael Parton",party:"Democrat"},{name:"Harold B. Parker",party:"Republican",status:"Incumbent"}]},
  // ============================== CHESHIRE ==============================
  {group:"Cheshire County",office:"Sheriff — 2-year term",does:"Leads the county sheriff's office, which handles court security, prisoner transport, and service of court papers.",candidates:[{name:"Eli Rivera",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Cheshire County",office:"County Attorney — 2-year term",does:"The county's chief prosecutor; decides which criminal cases the county brings to court.",candidates:[{name:"D. Chris McLaughlin",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Cheshire County",office:"County Treasurer — 2-year term",does:"Manages the county's money: receives, holds, and pays out county funds.",candidates:[{name:"Jack Wozmak",party:"Democrat",status:"Incumbent"}]},
  {group:"Cheshire County",office:"Register of Deeds — 2-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Anna Z. Tilton",party:"Democrat",status:"Incumbent"}]},
  {group:"Cheshire County",office:"Register of Probate — 2-year term",does:"Keeps probate court records for wills, estates, guardianships, and adoptions.",candidates:[{name:"Jeremy LaPlante",party:"Democrat",status:"Incumbent"}]},
  {group:"Cheshire County",office:"County Commissioner, District 1",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Benjamin Tilton",party:"Democrat"},{name:"Kate Day",party:"Republican"}]},
  {group:"Cheshire County",office:"County Commissioner, District 2",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Terry M. Clark",party:"Democrat",status:"Incumbent"}]},
  // ============================== COOS ==============================
  // NOTE: No Coos sheriff, county attorney, treasurer, register of deeds, or register of
  // probate race is on the 2026 ballot — those offices serve 4-year terms from the 2024
  // election (RSA 653:1 V) and are next up in 2028.
  {group:"Coos County",office:"County Commissioner, District 1",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Robert Theberge",party:"Republican"},{name:"Eamon Kelley",party:"Democrat"}]},
  {group:"Coos County",office:"County Commissioner, District 3",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Ray Gorman",party:"Republican"}]},
  // ============================== GRAFTON ==============================
  {group:"Grafton County",office:"Sheriff — 2-year term",does:"Leads the county sheriff's office, which handles court security, prisoner transport, and service of court papers.",candidates:[{name:"Jillian E. Myers",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Grafton County",office:"County Attorney — 2-year term",does:"The county's chief prosecutor; decides which criminal cases the county brings to court.",candidates:[{name:"Martha Ann Hornick",party:"Democrat",status:"Incumbent"},{name:"Matthew D. Bjelobrk",party:"Republican"}]},
  {group:"Grafton County",office:"County Treasurer — 2-year term",does:"Manages the county's money: receives, holds, and pays out county funds.",candidates:[{name:"Michael J. Cryans",party:"Democrat",status:"Incumbent"},{name:"Brian Dear",party:"Republican"}]},
  {group:"Grafton County",office:"Register of Deeds — 2-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Kelley Jean Monahan",party:"Republican",status:"Incumbent"},{name:"Brie Choate",party:"Democrat"}]},
  {group:"Grafton County",office:"Register of Probate — 2-year term",does:"Keeps probate court records for wills, estates, guardianships, and adoptions.",candidates:[{name:"Sharon Modjeska",party:"Democrat"}]},
  {group:"Grafton County",office:"County Commissioner, District 1",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"George Sykes",party:"Democrat"}]},
  {group:"Grafton County",office:"County Commissioner, District 3",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Katie Hedberg",party:"Democrat",status:"Incumbent"},{name:"Kimberly Chandonnet",party:"Republican"}]},
  // ============================== HILLSBOROUGH ==============================
  {group:"Hillsborough County",office:"Sheriff — 2-year term",does:"Leads the county sheriff's office, which handles court security, prisoner transport, and service of court papers.",candidates:[{name:"Brian Newcomb",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Hillsborough County",office:"County Attorney — 2-year term",does:"The county's chief prosecutor; decides which criminal cases the county brings to court.",candidates:[{name:"John J. Coughlin",party:"Republican",status:"Incumbent"},{name:"Travis Bennett",party:"Democrat"}]},
  {group:"Hillsborough County",office:"County Treasurer — 2-year term",does:"Manages the county's money: receives, holds, and pays out county funds.",candidates:[{name:"Beverly Cotton",party:"Democrat"},{name:"Christopher Maidment",party:"Republican"}]},
  {group:"Hillsborough County",office:"Register of Deeds — 2-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Dennis Hogan",party:"Republican",status:"Incumbent"},{name:"Mary Ann Crowell",party:"Democrat"}]},
  {group:"Hillsborough County",office:"Register of Probate — 2-year term",does:"Keeps probate court records for wills, estates, guardianships, and adoptions.",candidates:[{name:"Ross W. Terrio",party:"Republican"},{name:"June Trisciani",party:"Democrat"}]},
  {group:"Hillsborough County",office:"County Commissioner, District 1 — 2-year term",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Toni Pappas",party:"Republican",status:"Incumbent"},{name:"Pierre A. Cetoute",party:"Democrat"}]},
  {group:"Hillsborough County",office:"County Commissioner, District 2 — 2-year term",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"David Fredette",party:"Republican"},{name:"Sherry Dutzy",party:"Democrat"}]},
  {group:"Hillsborough County",office:"County Commissioner, District 3 — 2-year term",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Robert H. Rowe",party:"Republican",status:"Incumbent"},{name:"Julie Radhakrishnan",party:"Democrat"}]},
  // ============================== MERRIMACK ==============================
  // NOTE: Merrimack commissioner races are omitted (see GAP 7 in the header).
  {group:"Merrimack County",office:"Sheriff — 2-year term",does:"Leads the county sheriff's office, which handles court security, prisoner transport, and service of court papers.",candidates:[{name:"Peter Shephard",party:"Democrat"},{name:"Frank T. Cassidy",party:"Republican"}]},
  {group:"Merrimack County",office:"County Attorney — 2-year term",does:"The county's chief prosecutor; decides which criminal cases the county brings to court.",candidates:[{name:"Steven Endres",party:"Democrat"},{name:"Meg Hagaman",party:"Republican"}]},
  {group:"Merrimack County",office:"County Treasurer — 2-year term",does:"Manages the county's money: receives, holds, and pays out county funds.",candidates:[{name:"Kathleen Donnelly",party:"Democrat"}]},
  {group:"Merrimack County",office:"Register of Deeds — 2-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Erica S. Davis",party:"Democrat"},{name:"Samantha Morse",party:"Republican"}]},
  {group:"Merrimack County",office:"Register of Probate — 2-year term",does:"Keeps probate court records for wills, estates, guardianships, and adoptions.",candidates:[{name:"Jane Bradstreet",party:"Democrat"},{name:"Alyssa Ehl",party:"Republican"}]},
  // ============================== ROCKINGHAM ==============================
  // NOTE: Rockingham county-wide offices serve 4-year terms (2022 cohort, up in 2026).
  // A second commissioner district up in 2026 is omitted (see GAP 8 in the header).
  {group:"Rockingham County",office:"Sheriff — 4-year term",does:"Leads the county sheriff's office, which handles court security, prisoner transport, and service of court papers.",candidates:[{name:"Chuck Massahos",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Rockingham County",office:"County Attorney — 4-year term",does:"The county's chief prosecutor; decides which criminal cases the county brings to court.",candidates:[{name:"Patricia G. Conway",party:"Republican",status:"Incumbent"},{name:"Robert Wilson",party:"Democrat"}]},
  {group:"Rockingham County",office:"County Treasurer — 4-year term",does:"Manages the county's money: receives, holds, and pays out county funds.",candidates:[{name:"Kevin Coyle",party:"Democrat"},{name:"Scott Priestly",party:"Republican",status:"Incumbent"}]},
  {group:"Rockingham County",office:"Register of Deeds — 4-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Cathy Stacey",party:"Democrat / Republican",status:"Incumbent"}]},
  {group:"Rockingham County",office:"Register of Probate — 4-year term",does:"Keeps probate court records for wills, estates, guardianships, and adoptions.",candidates:[{name:"Douglas Marino",party:"Republican"},{name:"John Stark",party:"Democrat"}]},
  {group:"Rockingham County",office:"County Commissioner, District 3",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"Thomas Tombarello",party:"Democrat / Republican",status:"Incumbent"}]},
  // ============================== STRAFFORD ==============================
  // NOTE: The Dover ballot prints no district number for the commissioner race (see
  // GAP 9 in the header); any other commissioner-district races are unverified.
  {group:"Strafford County",office:"Sheriff — 2-year term",does:"Leads the county sheriff's office, which handles court security, prisoner transport, and service of court papers.",candidates:[{name:"Kathryn L. Mone",party:"Democrat",status:"Incumbent"},{name:"Richard Krauss",party:"Republican"}]},
  {group:"Strafford County",office:"County Attorney — 2-year term",does:"The county's chief prosecutor; decides which criminal cases the county brings to court.",candidates:[{name:"Emily C. Garod",party:"Democrat / Republican"}]},
  {group:"Strafford County",office:"County Treasurer — 2-year term",does:"Manages the county's money: receives, holds, and pays out county funds.",candidates:[{name:"Pamela J. Arnold",party:"Democrat"}]},
  {group:"Strafford County",office:"Register of Deeds — 2-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Catherine A. Berube",party:"Democrat / Republican"}]},
  {group:"Strafford County",office:"Register of Probate — 2-year term",does:"Keeps probate court records for wills, estates, guardianships, and adoptions.",candidates:[{name:"Jan Nedelka",party:"Democrat"},{name:"Nancy Sirois",party:"Republican"}]},
  {group:"Strafford County",office:"County Commissioner — 2-year term",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Only voters who live in this district vote in this race.",candidates:[{name:"George Maglaras",party:"Democrat / Republican"}]},
  // ============================== SULLIVAN ==============================
  // NOTE: Sullivan sheriff, county attorney, treasurer, and register of probate races
  // are omitted (see GAP 10 in the header). Current officers were NOT carried forward.
  {group:"Sullivan County",office:"Register of Deeds — 2-year term",does:"Records and preserves land and property documents for the county.",candidates:[{name:"Je Austin",party:"Democrat"},{name:"Renee Simino",party:"Republican",status:"Incumbent"}]},
  {group:"Sullivan County",office:"County Commissioner, District 1",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Voters across the whole county vote in this race; the winner must live in the district.",candidates:[{name:"Benjamin Nelson",party:"Democrat"},{name:"Joe Osgood",party:"Republican",status:"Incumbent"}]},
  {group:"Sullivan County",office:"County Commissioner, District 2",does:"Serves on the county's governing board, which sets the county budget and oversees county services. Voters across the whole county vote in this race; the winner must live in the district.",candidates:[{name:"Jim Bednar",party:"Democrat"},{name:"Ben Nelson",party:"Republican"}]},
];
