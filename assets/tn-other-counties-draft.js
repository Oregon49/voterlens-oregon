// ============================================================================
// DRAFT ONLY — DO NOT INTEGRATE WITHOUT REVIEW
// Tennessee "other counties" races for VoterLens — November 3, 2026 general
// election. This snippet covers ONLY the 5 of the other 90 Tennessee counties
// where a November county-office race was verified with a candidate field.
// It is NOT integrated into ballot-expansion.js. Paste the race objects below
// into a races array when integrating; the snippet alone is not a standalone
// parseable file (see the node --check note at the end of this header).
//
// SCOPE: The other 90 Tennessee counties = all 95 counties EXCEPT Shelby,
// Davidson, Knox, Hamilton, and Montgomery, which are handled by a separate
// worker. State legislature races are handled by another worker and are NOT
// in this file. Statewide races (Governor, U.S. Senate, U.S. House, amendments)
// already live in the tennessee: section of ballot-expansion.js.
//
// AUGUST-vs-NOVEMBER RULE (why most counties have zero entries): Tennessee
// regular county general elections are held on the first Thursday in August
// of even-numbered years (T.C.A. §§ 2-3-202 for August county offices and
// 2-3-203 for November state/federal offices, per CTAS), while state
// and federal offices are elected in November. Full-term county offices
// (county mayor, sheriff, trustee, clerk, register, assessor, county
// commission, constable, road/highway commissioner, school board) were
// decided August 6, 2026 and do NOT reappear November 3, 2026. The ONLY
// November county-office items found are vacancy / unexpired-term / special
// elections. Any later claim of a full-term November county race must be
// checked against this rule before inclusion.
//
// COUNTIES COVERED (5 races, 18 candidates):
//   Anderson  — 1 race,  2 candidates — County Commission, District 8
//               (special election; seat vacant because the August winner,
//               Elizabeth Henry, did not take office; District 8 covers the
//               Emory Valley, Woodland, and Hendrix Creek precincts).
//   Cheatham — 1 race,  1 candidate  — Constable, District 6 (unexpired term);
//               Bubba Parker is the only named candidate on the ballot
//               (write-in line also present). NOT marked "unopposed" in the
//               object because a write-in line exists.
//   Claiborne— 1 race,  8 candidates — County Mayor (special election; the
//               elected mayor, Joe Brooks, died and an interim mayor was
//               appointed). All 8 candidates are listed as Independent.
//               Otis "Mike" Campbell is the interim mayor; that is noted
//               here only, not as a status field, because he was appointed,
//               not elected to the seat.
//   Henry    — 1 race,  2 candidates — County Commission, District 2.
//               CAVEAT: the official ballot extraction did not clearly attach
//               an "unexpired term" label to this race itself (that label
//               clearly attaches to neighbouring School Board District 5 and
//               Constable District 4 items), so the vacancy basis is
//               unconfirmed even though the race is on the official
//               November ballot.
//   Polk     — 1 race,  5 candidates — County Commission, District 2
//               (unexpired term).
// All bios are "" — no bio was firmly verified from a neutral source, so
// none is invented. Party labels are copied from the ballot / BallotProject
// as Republican, Democrat, or Independent.
//
// COUNTIES WITH ZERO ENTRIES (85): Bedford, Benton, Bledsoe, Blount,
// Bradley, Campbell, Cannon, Carroll, Carter, Chester, Clay, Cocke, Coffee,
// Crockett, Cumberland, Decatur, DeKalb, Dickson, Dyer, Fayette, Fentress,
// Franklin, Gibson, Giles, Grainger, Greene, Grundy, Hamblen, Hancock,
// Hardeman, Hardin, Hawkins, Haywood, Henderson, Hickman, Houston,
// Humphreys, Jackson, Jefferson, Johnson, Lake, Lauderdale, Lawrence,
// Lewis, Lincoln, Loudon, Macon, Madison, Marion, Marshall, Maury, McMinn,
// McNairy, Meigs, Monroe, Moore, Morgan, Obion, Overton, Perry, Pickett,
// Putnam, Rhea, Roane, Robertson, Rutherford, Scott, Sequatchie, Sevier,
// Smith, Stewart, Sullivan, Sumner, Tipton, Trousdale, Unicoi, Union,
// Van Buren, Warren, Washington, Wayne, Weakley, White, Williamson, Wilson.
// For most of these, no November county-office race was found at all, which
// is the expected outcome under the August rule. The counties below were
// directly checked and have a specific basis for zero entries.
//
// GAPS / OMISSIONS (races or candidates deliberately NOT in this draft):
// - Carter County: Election Commission notice confirms 5th District County
//   Commission (unexpired term, 1 seat) and 7th & 8th District Constable
//   (unexpired term, 1 seat) were extended to the Nov 3, 2026 ballot, but
//   candidate names were NOT verified. The linked official sample ballot
//   failed to fetch; that fetch was NOT retried. Also noted there: 8th
//   District School Board (unexpired term) certified write-in process —
//   school race, excluded by task.
// - Jefferson County: official vacancy notice confirms Highway Commissioner,
//   District 2 (unexpired term) on the Nov 3, 2026 ballot, but candidate
//   names were NOT verified. Label discrepancy: the Standard Banner calls
//   the same office "county road commissioner for District 2".
// - Cheatham County, Constable District 5 (unexpired term): on the November
//   ballot per the Election Commission special notice, but the official
//   Precinct 5-1 November ballot shows "NO CANDIDATE QUALIFIED" with a
//   write-in line only — so no candidate race is drafted for District 5.
//   (An older report of a legislative-body tie-break for District 5, Collier
//   vs Terlinden, appears to concern an earlier cycle and was not used.)
// - Smith County: local reporting confirms a special election to fill vacant
//   county commission seats, including District 8 (Elmwood/Chestnut Mound),
//   where no one qualified in August and nine candidates returned qualifying
//   papers — but the nine names were NOT verified, and the Election
//   Commission's referenced sampleballot.pdf was not retrieved. Zero
//   entries; the race is a gap, not a draft.
// - Overton County: local reporting quotes the Administrator of Elections
//   citing a November "County Commission District 1" local race, but no
//   November candidate field was verified. A GoodParty District 1 list
//   (Savage, Officer, Matthews) was NOT used: it conflicts with the August
//   ballot field and with the August winners now holding the seats
//   (Martin, Melton, Robbins, terms 2026-2030). Zero entries; gap.
// - Henry County, on the same official November ballot but NOT drafted:
//   County School Board District 5 (unexpired term) — Tandy Darby (R) vs
//   Tas Smith (I) — school race, excluded; Constable District 4 (unexpired
//   term) — "No Candidate Qualified", write-in only; Road Board Commission
//   District 4 (unexpired term) — "No Candidate Qualified", write-in only.
// - Madison County: official November sample ballot read in full — no
//   county-office race. Excluded items found on it: School Board District 5,
//   Position 2 (unexpired term), Joe Londino (R) vs Larry Greer (D) —
//   school race; City of Medon Mayor/Alderman and City of Three Way
//   Mayor/Alderman Position 1 — city races, excluded.
// - Rutherford County: secondary reporting (not a direct ballot read) states
//   county and Murfreesboro offices were decided Aug 6, 2026; the November
//   ballot covers Congress, governor, General Assembly, and Smyrna,
//   La Vergne, and Eagleville municipal offices only — excluded. (A
//   same-named Rutherford County guide from North Carolina found in search
//   is NOT Tennessee and was not used.)
// - Tipton County: official November sample ballot read in full — the only
//   county-office item is Constable District 7 (unexpired term), "No
//   Candidate Qualified", write-in only — so zero entries. Also on it:
//   School Board District 7 (unexpired term) — school race, excluded — and
//   municipal races for Atoka, Burlison, Gilt Edge, Covington, Garland,
//   Mason, Munford, plus Brighton referenda — all excluded.
// - Polk County: City of Ducktown Commissioner (James Talley) on the same
//   ballot — municipal, excluded.
// - Cheatham County: Town of Kingston Springs City Commissioner races
//   (incl. an unexpired term) and Town of Pleasant View municipal races —
//   city races, excluded.
// - Weakley County: November election notice lists Dresden, Greenfield,
//   Martin, McKenzie, and Sharon municipal races only — city, excluded; no
//   county race stated.
// - Claiborne County verification caveat: the candidate field is verified
//   via BallotProject's independent reproduction plus campaign sites; the
//   Election Commission's sample-ballot page names its PDF
//   ("Claiborne-Newspaper-2026G") but text extraction did not expose a
//   usable PDF link, so the official PDF itself was not text-read. The
//   field is included because the independent reproduction plus two
//   campaign sites agree on the race, date, and special-election status.
// - All full-term county offices decided August 6, 2026 in all 90 counties:
//   deliberately NOT carried forward (see August rule above).
// - All city/municipal races and all school-district races found anywhere:
//   deliberately NOT built as county races.
// - Legislature races (State Senate / State House): handled by the other
//   worker; not duplicated here.
// - Shelby, Davidson, Knox, Hamilton, Montgomery counties: handled by the
//   other worker; not duplicated here. (Hamilton's November sample ballot
//   and notice were used only as pattern confirmation that November ballots
//   carry state/federal/legislative plus municipal races.)
//
// SOURCES (every URL actually used):
// - UT County Technical Assistance Service, Dates for Regular Elections:
//   https://www.ctas.tennessee.edu/eli/dates-regular-elections
// - Tennessee Secretary of State, 2026 candidate lists (state/federal only):
//   http://sos.tn.gov/elections/2026-candidate-lists
// - Anderson County Democratic Party, GOTV guide (PDF):
//   https://www.andersoncountydemocraticparty.com/s/GOTV-GUIDE-NOV.pdf
// - Oak Ridger, early-voting article (Anderson/Roane), Oct 13, 2026:
//   https://www.oakridger.com/story/news/politics/elections/2026/10/13/early-voting-details-for-anderson-and-roane-voters/92174113007/
// - Anderson County Democratic Party blog:
//   https://www.andersoncountydemocraticparty.com/blog/welcome-to-anderson-county
// - Cheatham County Election Commission, election information / special
//   election notice: https://CHEATHAMCOUNTYTN.GOV/election_results.html
// - Cheatham County Election Commission, sample-ballot index:
//   https://cheathamcountytn.gov/election_sample_ballot.html
// - Cheatham County official November ballot, Precinct 6-1 City:
//   https://www.cheathamcountytn.gov/assets/pdfs/sample_ballots/general/precinct6_1_city.pdf
// - Cheatham County official November ballot, Precinct 5-1:
//   https://cheathamcountytn.gov/assets/pdfs/sample_ballots/general/precinct5_1.pdf
// - BallotProject, Claiborne County ballot, Nov 3, 2026:
//   https://ballotproject.org/tn/claiborne/elections/2026-11-03/ballot
// - J.D. Estep campaign site: https://www.votejd.net/
// - Whitt Shuford campaign site: https://whittshuford.com/vote/
// - Claiborne County Election Commission, sample-ballot page:
//   https://claibornevotes.com/current-sample-ballot/
// - Henry County official newspaper ballot (PDF):
//   https://irp.cdn-website.com/76eef5f7/files/uploaded/Henry+G26+Newspaper+Ballot.pdf
// - Polk County official sample ballot (PDF):
//   https://www.votepolktn.com/_files/ugd/73cd5e_0bd11333d46d43a59bedf4aa418c6af7.pdf
// - Madison County official November sample ballot:
//   https://madisoncountytn.gov/DocumentCenter/View/18215/November-3-2026-Sample-Ballot
// - Daily News Journal, Rutherford County voter guide:
//   https://www.dnj.com/story/news/2026/10/14/where-when-vote-early-rutherford-co-nov-3-ballot/92189779007/
// - League of Women Voters, Murfreesboro/Rutherford voter guide:
//   https://murfreesboro-rutherfordcountytn.lwv.org/voterguide
// - Tipton County official November sample ballot (PDF):
//   https://www.tiptonco.com/Site Setup/document_center/Elections/2026_Nov_Sample Ballot.pdf
// - Carter County Election Commission:
//   https://cartercountytn.gov/services/election_office.php
// - Jefferson County Highway Commissioner vacancy notice:
//   https://jeffersoncountytn.gov/wp-content/uploads/2026/09/Highway-Commissioner-Vacancy.pdf
// - Jefferson County public notices:
//   https://jeffersoncountytn.gov/public-notices-meetings/
// - Standard Banner, Jefferson County early-voting article:
//   https://www.standardbanner.com/articles/featured-stories/new-on-tuesday-early-voting-starts-tomorrow/
// - Carthage Courier, Smith County early-voting article:
//   https://www.carthagecourier.com/2026/10/13/early-voting-gets-underway-for-elections/
// - Smith County Election Commission, voters page:
//   https://smithcountyelection.com/voters.html
// - Upper Cumberland Now, Overton County early-voting article:
//   https://theucnow.com/2026/10/14/early-voting-starts-strong-throughout-upper-cumberland/
// - Hamilton County Election Commission, official sample ballot (pattern
//   confirmation only; Hamilton is out of scope):
//   https://elect.hamiltontn.gov/Portals/12/HTML/GenSample.html
// - Hamilton County Election Commission, November notice (pattern only):
//   https://elect.hamiltontn.gov/NovNoE.aspx
//
// VERIFICATION: node --check was run on a temp wrapper (const
// tnOtherCountiesDraft = [ <the race objects below> ];) because this snippet
// alone is not a standalone parseable file. Result: PASS (see handoff).
// ============================================================================
{group:"Anderson County",office:"County Commission \u2014 District 8",does:"The county's legislative body \u2014 sets the county budget and property-tax rate and oversees county departments, roads, and services. This is a special election for one District 8 seat.",candidates:[{name:"Gina Grubb",party:"Democrat",bio:""},{name:"Don Layton",party:"Republican",bio:""}]},
{group:"Cheatham County",office:"Constable \u2014 District 6 (Unexpired Term)",does:"An elected peace officer for the district who serves court papers and helps keep the peace. This race fills the remainder of an unexpired term.",candidates:[{name:"Bubba Parker",party:"Independent",bio:""}]},
{group:"Claiborne County",office:"County Mayor",does:"The county's chief executive and financial officer \u2014 prepares the budget and runs day-to-day county government. This is a special election to fill the office.",candidates:[{name:"Otis \"Mike\" Campbell",party:"Independent",bio:""},{name:"Jack C Daniels",party:"Independent",bio:""},{name:"J.D. Estep",party:"Independent",bio:""},{name:"Daniel (Doc) Hurst",party:"Independent",bio:""},{name:"Danny \"Harland Stonewall\" Jones",party:"Independent",bio:""},{name:"Whitt Shuford",party:"Independent",bio:""},{name:"Randall \"O.T.\" Smith",party:"Independent",bio:""},{name:"Richard H. Smith",party:"Independent",bio:""}]},
{group:"Henry County",office:"County Commission \u2014 District 2",does:"The county's legislative body \u2014 sets the county budget and property-tax rate and oversees county departments, roads, and services.",candidates:[{name:"Paul J Neal",party:"Independent",bio:""},{name:"Eric Walker",party:"Independent",bio:""}]},
{group:"Polk County",office:"County Commission \u2014 District 2 (Unexpired Term)",does:"The county's legislative body \u2014 sets the county budget and property-tax rate and oversees county departments, roads, and services. This race fills the remainder of an unexpired term.",candidates:[{name:"Shawn Pritchett",party:"Republican",bio:""},{name:"John Tyler Longley",party:"Independent",bio:""},{name:"D. Travis Mull",party:"Independent",bio:""},{name:"Debbie Lewis Silvers",party:"Independent",bio:""},{name:"Thristian \"Toot\" Swallows",party:"Independent",bio:""}]},
