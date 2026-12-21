// Tennessee State Legislature — DRAFT ONLY, Nov 3, 2026 general election.
// DO NOT merge into assets/ballot-expansion.js without parent review.
// DO NOT publish, DO NOT push. Local draft only.
//
// SOURCES (accessed Oct 28, 2026):
//  (1) Tennessee Secretary of State — 2026 Candidate Lists index:
//      https://sos.tn.gov/elections/2026-candidate-lists
//  (2) Tennessee Secretary of State — Candidates for Tennessee Senate, Nov 3, 2026
//      General Election (official PDF, linked from (1)):
//      https://sos-prod.tnsosgovfiles.com/s3fs-public/document/TNSenate_Nov2026.pdf
//  (3) Tennessee Secretary of State — Candidates for Tennessee House of
//      Representatives, Nov 3, 2026 General Election (official PDF, linked from (1)):
//      https://sos-prod.tnsosgovfiles.com/s3fs-public/document/TNHouse_Nov2026.pdf
//      Sources (1)-(3) are the PRIMARY authority for every name/party below.
//      SOS party label "Democratic" is rendered "Democrat" to match
//      ballot-expansion.js style; "Independent" is unchanged.
//  (4) BallotReady — Tennessee General Election, Nov 3, 2026 (independent
//      reproduction of the general-election ballot):
//      https://www.ballotready.org/elections/tennessee-general-election-491e8bff-f877-4c4a-83be-3f8ccc9d6ae3
//      Confirms all 17 Senate races and most House races; its House extraction
//      omits several districts (1-10, 20, 21, 23, 34, 37, 39, 40, 53, 61, 63, 66,
//      69, 72, 76, 83, 84, 95 in the crawled text) — those rest on (3) plus (5)-(7).
//  (5) Wikipedia — 2026 Tennessee Senate election (primary results, incumbent
//      and retirement status; Senate page crawl Oct 25, 2026, pre-dates some
//      primary-result fields, so it was NOT used alone for any nominee):
//      https://en.wikipedia.org/wiki/2026_Tennessee_Senate_election
//  (6) Wikipedia — 2026 Tennessee House of Representatives election (overview
//      table of nominees, incumbent/retiring/defeated status, primary results):
//      https://en.wikipedia.org/wiki/2026_Tennessee_House_of_Representatives_election
//  (7) County / news cross-checks for contested or changed races:
//      - Hamilton County Election Commission, Official Sample Ballot, State &
//        Federal General Election, Nov 3, 2026:
//        https://elect.hamiltontn.gov/Portals/12/HTML/GenSample.html
//        (Senate 11: Watson/Roberts; House 26: Greg Martin alone; House 27,
//        28, 29, 30 as in (3).)
//      - WSMV/WVLT, "Election 2026: Everything you need to know about TN House
//        and Senate candidates" (Middle Tennessee Senate/House lists):
//        https://www.wvlt.tv/2026/09/28/election-2026-is-almost-here-heres-everything-you-need-know-about-tn-house-senate-candidates/
//      - The Tennessean, "Your Tennessee voter guide for Election Day 2026":
//        https://www.tennessean.com/story/opinion/columnists/2026/10/22/tennessee-voter-guide-election-day-2026/92358253007/
//      - Nashville Banner, 2026 Voter's Guide (Davidson County Senate 19/21,
//        House 50-60):
//        https://nashvillebanner.com/2026-voters-guide/
//      - Commercial Appeal, Aug 6, 2026 primary winners (Shelby County Senate
//        29/31/33 and House 83-88):
//        https://www.commercialappeal.com/story/news/politics/elections/2026/08/06/tennessee-senate-house-primary-election-results-memphis/91112999007/
//      - Daily News Journal, Rutherford County Nov 3 voter guide (Senate 13,
//        House 13/34/37/48/49):
//        https://www.dnj.com/story/news/2026/10/14/where-when-vote-early-rutherford-co-nov-3-ballot/92189779007/
//      - Wilson County Election Commission sample ballot, Nov 3, 2026
//        (Senate 17; House 40/46/57):
//        https://www.wilsontnvotes.gov/uploads/files/11ecd6ab8b7a94e16cfcde1a441679a5be17f3df.pdf
//      - Shelby County sample-ballot coverage for House 84 (see GAPS):
//        https://theballotbrief.com/state/tennessee/shelby-county
//      - Tennessee Lookout via Tellico Village Connection, "Stockard on the
//        Stump: One man picks state rep in Memphis" (House 84 replacement):
//        https://www.tellicovillageconnection.com/news/state/article_48174d0e-bbc5-5691-a2fe-2e6fa1c1c55b.html
//
// COVERAGE:
//  Senate: the 17 ODD-numbered districts only — 1, 3, 5, 7, 9, 11, 13, 15, 17,
//  19, 21, 23, 25, 27, 29, 31, 33. Tennessee senators serve staggered 4-year
//  terms; these are the seats last elected in 2022. The 16 EVEN-numbered
//  districts (2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32) were
//  elected in 2024, serve to 2028, and are EXCLUDED — none is on the Nov 3,
//  2026 ballot. (Ballotpedia News, Apr 10, 2026, says "17 of 34 Senate seats";
//  that "34" is an error in that article — the chamber has 33 seats, confirmed
//  by the SOS Senate list, which contains only the 17 districts above.)
//  House: 98 races with a printed candidate, i.e. all districts EXCEPT 93
//  (see GAPS). All 99 House seats are up every 2 years.
//  NOTE on Senate District 5: incumbent Randy McNally retired (announced
//  Feb 26, 2026); Jimmy Matlock is NOT marked Incumbent.
//  NOTE on dual-ballot candidates (verified in both the legislative list and
//  the U.S. House list): Senate 31 incumbent Brent Taylor is ALSO the
//  Republican nominee for U.S. House District 9, and House 86 incumbent
//  Justin Pearson is ALSO the Democratic nominee for U.S. House District 9.
//  Both names are on both ballots; a win in both would force a resignation
//  from one seat. This draft lists them in the legislative race exactly as
//  the SOS general list does and does not resolve the dual candidacy.
//  Bios: left bio:"" for every candidate — no bio was invented. No candidate
//  is marked Incumbent unless (5)/(6) confirms a sitting incumbent seeking
//  re-election in that district. "Unopposed" in the notes below means a single
//  printed candidate in the SOS general list (a write-in line still appears
//  on the ballot, but no write-in name is listed here, per the task rule).
//  Name rule: first name + last name (+ generational suffix), as displayed in
//  the sources; middle initials, middle names, and quoted nicknames from the
//  SOS PDF are dropped and recorded in GAPS so the parent can restore them
//  if ballot-verbatim names are preferred at merge time.
//
// GAPS / OMISSIONS / CONFLICTS — read before merging:
//  - HOUSE 93 OMITTED (no race object): the SOS House list prints literally
//    "No Candidate Qualified" for District 93, and the Shelby County sample
//    ballot prints a write-in line only. Per the task rule, write-ins are not
//    listed unless they print on the ballot, so no candidate is listed here.
//    Background (Wikipedia / Democracy Docket / Ballot Access News): the
//    incumbent G. A. Hardaway failed to qualify for the primary (24 valid
//    signatures of 25 required), died in April 2026, his son T. J. Hardaway
//    was appointed to the seat and then dropped his write-in bid; five
//    certified general-election write-in candidates are reported (John
//    Bradley, Brandon "DD" Washington, Mitchell Morrison, Tommy Brewington,
//    Calvin Lacy per Wikipedia's District 93 section; one other account names
//    Kyler Gilkey as a declared write-in). NONE is printed on the ballot, so
//    none is included. This race MUST be handled specially at merge time
//    (e.g. a "write-in only — no names on your ballot" notice), not silently
//    dropped.
//  - HOUSE 26 CONFLICT, resolved in favor of the SOS general list + Hamilton
//    County sample ballot: Nathan Denton (Democrat) WON the Aug 6 Democratic
//    primary (2,517 votes, per Wikipedia's District 26 section and primary
//    reporting), and still appears in some voter guides, BUT he does NOT
//    appear in the SOS Nov 2026 general-election list nor on the Hamilton
//    County generic sample ballot, which shows Greg Martin (Republican)
//    alone. This draft therefore lists Martin as the sole printed candidate
//    and does NOT list Denton. The reason for Denton's absence (withdrawal
//    or other) was NOT verified — flag for the parent to confirm before
//    merging; do not re-add Denton without a sample-ballot source.
//  - HOUSE 44 CONFLICT, resolved in favor of the SOS general list: Wikipedia's
//    House overview table lists "Jennifer J. Barton (Republican)" alongside
//    William Lamberth, but Barton appears in NEITHER the SOS Nov 2026 general
//    list NOR the Tennessean/WSMV general-election lists, which both show
//    Lamberth (Republican) vs. Latoya Holcomb (Democrat). Barton is OMITTED.
//    (She may have been a primary candidate; that was not verified.)
//  - HOUSE 84 REPLACEMENT, resolved in favor of the SOS general list + Shelby
//    County sample ballot: Joe Towns Jr. (Democrat, incumbent since 1995)
//    won the Aug 6 Democratic primary (72.9% over Kyler Gilkey), but he also
//    won the Shelby County Criminal Court Clerk race and resigned the House
//    seat Aug 31, 2026; the Shelby County Democratic Party named Matthew
//    Szalaj as the replacement nominee. The SOS general list and the Shelby
//    sample ballot both show Szalaj (Democrat) alone, unopposed. Towns is NOT
//    listed, is NOT marked incumbent, and Szalaj is NOT marked incumbent.
//  - SENATE 31 / HOUSE 86 dual candidacies: see COVERAGE note above.
//  - UNOPPOSED on the printed ballot (single SOS candidate; write-in line
//    only besides that name): Senate 1, 3, 9, 15, 19, 21, 25, 29, 33 (9 races).
//    House 1, 2, 4, 9, 10, 12, 15, 17, 21, 22, 26, 36, 39, 50, 51, 53, 54, 56,
//    58, 72, 73, 74, 76, 81, 82, 84, 85, 86, 88, 90, 91, 95, 96, 98 (34 races).
//    "Unopposed" was NOT separately re-confirmed district-by-district beyond
//    the SOS list itself; if the parent wants a stronger standard, re-check
//    each against its county sample ballot.
//  - NAME VARIANTS (same person; draft uses the shorter display form; SOS
//    form in parentheses): Senate 7 Richard Briggs (SOS "Richard M. Briggs");
//    Senate 27 David Hardy (SOS "David A Hardy"); Senate 29 Raumesh Akbari
//    (BallotReady "Raumesh Aleza Akbari"); Senate 33 London Lamar (BallotReady
//    "London P. Lamar"); House 5 David Hawk (SOS "David B. Hawk"); House 7
//    Rebecca Alexander (SOS "Rebecca Keefauver Alexander"); House 9 Gary Hicks
//    (SOS "Gary W Hicks Jr"); House 20 Jeff Coggin (SOS "Jeff 'Cog' Coggin");
//    House 24 Daniel Jones (Wikipedia "Daniel F. Jones"); House 28 Demetrus
//    Coonrod (SOS "Demetrus 'Meechie' Coonrod"); House 29 Ryan Scofield (SOS
//    "Ryan V. Scofield"); House 30 Esther Helton-Haynes (SOS "Esther Helton
//    Haynes", no hyphen); House 31 Andrew Swafford (SOS "Andy (Andrew) J.
//    Swafford"); House 32 Jack Stockton (SOS "Jack L. Stockton"); House 38
//    Kelly Keisling (SOS "Kelly T Keisling"); House 40 Daniel Hawthorne (SOS
//    "Daniel T. Hawthorne" — middle initial KEPT here because the Wilson
//    County sample ballot and DNJ both print it); House 41 R. Jason Goodman
//    (kept as displayed in all sources); House 42 Ryan Williams (SOS "Ryan D.
//    Williams"); House 44 William Lamberth (BallotReady "William Gary
//    Lamberth"); House 52 Michele Vetter (Nashville Banner spells "Michelle
//    Vetter" — SOS spelling used); House 53 Jason Powell (SOS "Jason L
//    Powell"); House 54 Vincent Dixie (Wikipedia "Vincent B. Dixie"); House 57
//    Susan Lynn (SOS "Susan M Lynn"); House 58 Harold Love Jr. (SOS "Harold
//    M. Love, Jr."); House 62 Brieanna Akers (SOS "Brieanna L Akers"); House
//    64 Scott Cepicky (BallotReady "Scott E. Cepicky"); House 65 Julian
//    Pierre-Griffin (SOS "Julian Herbert Pierre-Griffin"); House 66 Sabi Kumar
//    (SOS "Sabi 'Doc' Kumar"); House 67 Ronnie Glynn (SOS "Ronnie L. Glynn");
//    House 74 Jay Reedy (SOS "Jay D. Reedy"); House 77 Erin Reid (SOS "Erin
//    Jerrod Reid"); House 78 Hillary Capes-Gwinn (spelling as in SOS);
//    House 80 Andrea Bond Johnson (BallotReady hyphenates "Bond-Johnson");
//    House 81 Brett Giannini (SOS "Brett A. Giannini"); House 87 Reggie Hall
//    (SOS "Reggie William Hall" — full form used in the race object because
//    BallotReady shortens it to "Reggie Hall" and the two could be confused;
//    see race object); House 88 Larry Miller (SOS "Larry J. Miller"); House
//    89 Randy Debord (BallotReady capitalizes "DeBord" — SOS form used);
//    House 91 Torrey Harris (SOS "Torrey C. Harris"); House 94 Francine
//    Johnson (BallotReady "Francine L. Johnson"); House 96 Telisa Franklin
//    (no middle initial in any general-election source); House 99 William
//    Mouzon (SOS "William P Mouzon"). Senate 1 J. Adam Lowe and Senate 3
//    Rusty Crowe are kept as displayed (SOS: "J. Adam Lowe"; BallotReady:
//    "Dewey 'Rusty' Crowe").
//  - Spelling note: House 44 Democrat is "Latoya Holcomb" in the SOS list
//    (capital T) and "LaToya Holcomb" in BallotReady; SOS form used.
//  - House 60: SOS "Eva Angelina Romero" is rendered "Eva Romero" under the
//    name rule above (Nashville Banner also uses "Eva Romero").
//  - No district was omitted for lack of two-source verification except House
//    93 (no printed candidate at all). Every other name/party below appears
//    in the SOS Nov 2026 general list; most are additionally confirmed by
//    BallotReady, a county sample ballot, or a news voter guide as cited.
//  - Candidate order within each race follows the SOS PDF order (not ballot
//    order, which was not verified). Compare against the official sample
//    ballot before voting.
{group:"Tennessee Legislature",office:"State Senator — District 1",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"J. Adam Lowe",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 3",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Rusty Crowe",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 5",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Jimmy Matlock",party:"Republican",bio:""},{name:"David Miller",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 7",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Richard Briggs",party:"Republican",status:"Incumbent",bio:""},{name:"Bryan Langan",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 9",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Steve Southerland",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 11",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Bo Watson",party:"Republican",status:"Incumbent",bio:""},{name:"Tim Roberts",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 13",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Dawn White",party:"Republican",status:"Incumbent",bio:""},{name:"Angela Evans Wynn",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 15",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Paul Bailey",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 17",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Mark Pody",party:"Republican",status:"Incumbent",bio:""},{name:"Lindsey Patrick-Wright",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 19",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Charlane Oliver",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 21",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Jeff Yarbro",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 23",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Kerry Roberts",party:"Republican",status:"Incumbent",bio:""},{name:"David Lee Marcum",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 25",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Ed Jackson",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 27",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Jack Johnson",party:"Republican",status:"Incumbent",bio:""},{name:"David Hardy",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 29",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Raumesh Akbari",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 31",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"Brent Taylor",party:"Republican",status:"Incumbent",bio:""},{name:"David Weatherspoon",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Senator — District 33",does:"Votes on Tennessee laws, the state budget, and taxes.",candidates:[{name:"London Lamar",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 1",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jessica Means",party:"Republican",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 2",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Gary Stidham",party:"Republican",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 3",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Timothy Hill",party:"Republican",status:"Incumbent",bio:""},{name:"Lori Love",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 4",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Renea Jones",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 5",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"David Hawk",party:"Republican",status:"Incumbent",bio:""},{name:"Catherine Bacon",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 6",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Tim Hicks",party:"Republican",status:"Incumbent",bio:""},{name:"Brad Batt",party:"Democrat",bio:""},{name:"Rodger Broadwater",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 7",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Rebecca Alexander",party:"Republican",status:"Incumbent",bio:""},{name:"Sarah Jayne Della Vecchia",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 8",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jordan Henderson",party:"Republican",bio:""},{name:"Hilary Trudell",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 9",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Gary Hicks",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 10",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Rick Eldridge",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 11",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Kenny Cody",party:"Republican",bio:""},{name:"Sheila Grooms McMahan",party:"Democrat",bio:""},{name:"Larry Jeremiah Brown",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 12",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Fred Atchley",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 13",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Robert Stevens",party:"Republican",status:"Incumbent",bio:""},{name:"Brett Windrow",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 14",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jason Zachary",party:"Republican",status:"Incumbent",bio:""},{name:"Lindsay Young Honaker",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 15",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Sam McKenzie",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 16",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Michele Carringer",party:"Republican",status:"Incumbent",bio:""},{name:"Eliza Boles",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 17",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Andrew Farmer",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 18",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Elaine Davis",party:"Republican",status:"Incumbent",bio:""},{name:"Bryan Goldberg",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 19",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Dave Wright",party:"Republican",status:"Incumbent",bio:""},{name:"Jenny Fowler",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 20",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Tom Stinnett",party:"Republican",status:"Incumbent",bio:""},{name:"Karen Gertz",party:"Democrat",bio:""},{name:"Jeff Coggin",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 21",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Lowell Russell",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 22",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Dan Howell",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 23",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Mark Cochran",party:"Republican",status:"Incumbent",bio:""},{name:"Jeremy Bromwell",party:"Independent",bio:""},{name:"Jason Hitt",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 24",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Kevin Raper",party:"Republican",status:"Incumbent",bio:""},{name:"Daniel Jones",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 25",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Cameron Sexton",party:"Republican",status:"Incumbent",bio:""},{name:"Monica Mowdy",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 26",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Greg Martin",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 27",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Michele Reneau",party:"Republican",status:"Incumbent",bio:""},{name:"Paige Quirin",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 28",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Yusuf Hakeem",party:"Democrat",status:"Incumbent",bio:""},{name:"Demetrus Coonrod",party:"Independent",bio:""},{name:"Johnny Horne",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 29",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Greg Vital",party:"Republican",status:"Incumbent",bio:""},{name:"Ryan Scofield",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 30",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Esther Helton-Haynes",party:"Republican",status:"Incumbent",bio:""},{name:"Art Rymer",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 31",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Andrew Swafford",party:"Republican",bio:""},{name:"Michael Woodlee",party:"Democrat",bio:""},{name:"Keith Nolan",party:"Independent",bio:""},{name:"Randy Sharp",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 32",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jack Stockton",party:"Republican",bio:""},{name:"Ali Simpson",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 33",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Rick Scarbrough",party:"Republican",status:"Incumbent",bio:""},{name:"Anne Backus",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 34",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Tim Rudd",party:"Republican",status:"Incumbent",bio:""},{name:"Owen Farnsworth",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 35",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"William Slater",party:"Republican",status:"Incumbent",bio:""},{name:"Phil Barnes",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 36",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Noah Smith",party:"Republican",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 37",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Charlie Baum",party:"Republican",status:"Incumbent",bio:""},{name:"Mary Ann Young",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 38",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Kelly Keisling",party:"Republican",status:"Incumbent",bio:""},{name:"Seth McMillan",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 39",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Iris Rudder",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 40",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Michael Hale",party:"Republican",status:"Incumbent",bio:""},{name:"Daniel T. Hawthorne",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 41",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Ed Butler",party:"Republican",status:"Incumbent",bio:""},{name:"R. Jason Goodman",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 42",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Ryan Williams",party:"Republican",status:"Incumbent",bio:""},{name:"Trenton Tyler Strode",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 43",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Paul Sherrell",party:"Republican",status:"Incumbent",bio:""},{name:"Samantha Petit",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 44",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"William Lamberth",party:"Republican",status:"Incumbent",bio:""},{name:"Latoya Holcomb",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 45",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Brian Stewart",party:"Republican",bio:""},{name:"Mandy Cook",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 46",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Clark Boyd",party:"Republican",status:"Incumbent",bio:""},{name:"Dominic Howard",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 47",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Rush Bricken",party:"Republican",status:"Incumbent",bio:""},{name:"Mike Stein",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 48",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Bryan Terry",party:"Republican",status:"Incumbent",bio:""},{name:"Matt Ferry",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 49",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Mike Sparks",party:"Republican",status:"Incumbent",bio:""},{name:"Connie Casha",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 50",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Bo Mitchell",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 51",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Aftyn Behn",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 52",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Michele Vetter",party:"Republican",bio:""},{name:"Justin Jones",party:"Democrat",status:"Incumbent",bio:""},{name:"Martez Coleman",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 53",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jason Powell",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 54",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Vincent Dixie",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 55",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jayla Thomas",party:"Republican",bio:""},{name:"John Ray Clemmons",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 56",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Bob Freeman",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 57",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Susan Lynn",party:"Republican",status:"Incumbent",bio:""},{name:"Matt Burchfield",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 58",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Harold Love Jr.",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 59",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Bill Hancock",party:"Republican",bio:""},{name:"Mark Proctor",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 60",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Eva Romero",party:"Republican",bio:""},{name:"Shaundelle Brooks",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 61",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Gino Bulso",party:"Republican",status:"Incumbent",bio:""},{name:"Becca Ripley",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 62",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Pat Marsh",party:"Republican",status:"Incumbent",bio:""},{name:"Brieanna Akers",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 63",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jake McCalmon",party:"Republican",status:"Incumbent",bio:""},{name:"Laura Andreson",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 64",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Scott Cepicky",party:"Republican",status:"Incumbent",bio:""},{name:"Craig D'Apolito",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 65",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Lee Reeves",party:"Republican",status:"Incumbent",bio:""},{name:"Julian Pierre-Griffin",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 66",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Sabi Kumar",party:"Republican",status:"Incumbent",bio:""},{name:"Tamara Bavendam",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 67",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Chris Lanier",party:"Republican",bio:""},{name:"Ronnie Glynn",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 68",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Aron Maberry",party:"Republican",status:"Incumbent",bio:""},{name:"Garfield Scott",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 69",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jody Barrett",party:"Republican",status:"Incumbent",bio:""},{name:"Rachael Murray",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 70",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Clay Doggett",party:"Republican",status:"Incumbent",bio:""},{name:"Rayanne Moos",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 71",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Kip Capley",party:"Republican",status:"Incumbent",bio:""},{name:"Matt Day",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 72",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Kirk Haston",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 73",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Chris Todd",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 74",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jay Reedy",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 75",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Michael Lankford",party:"Republican",status:"Incumbent",bio:""},{name:"Allie Phillips",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 76",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Tandy Darby",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 77",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Rusty Grills",party:"Republican",status:"Incumbent",bio:""},{name:"Erin Reid",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 78",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Perry Keenan",party:"Republican",bio:""},{name:"Hillary Capes-Gwinn",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 79",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Brock Martin",party:"Republican",status:"Incumbent",bio:""},{name:"Kirk Carter",party:"Independent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 80",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Julian McTizic",party:"Republican",bio:""},{name:"Andrea Bond Johnson",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 81",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Brett Giannini",party:"Republican",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 82",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Chris Hurt",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 83",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Mark White",party:"Republican",status:"Incumbent",bio:""},{name:"Margaret Price",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 84",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Matthew Szalaj",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 85",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Jesse Chism",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 86",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Justin Pearson",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 87",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Reggie William Hall",party:"Republican",bio:""},{name:"Karen Camper",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 88",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Larry Miller",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 89",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Justin Lafferty",party:"Republican",status:"Incumbent",bio:""},{name:"Randy Debord",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 90",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Gloria Johnson",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 91",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Torrey Harris",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 92",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Todd Warner",party:"Republican",status:"Incumbent",bio:""},{name:"Teri Mai",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 94",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Ron Gant",party:"Republican",status:"Incumbent",bio:""},{name:"Francine Johnson",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 95",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Kevin Vaughan",party:"Republican",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 96",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Telisa Franklin",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 97",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"John Gillespie",party:"Republican",status:"Incumbent",bio:""},{name:"Jesse Huseth",party:"Democrat",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 98",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Antonio Parkinson",party:"Democrat",status:"Incumbent",bio:""}]},
{group:"Tennessee Legislature",office:"State Representative — District 99",does:"Votes on Tennessee laws, the state budget, and taxes; the House initiates revenue bills.",candidates:[{name:"Tom Leatherwood",party:"Republican",status:"Incumbent",bio:""},{name:"William Mouzon",party:"Independent",bio:""}]},
