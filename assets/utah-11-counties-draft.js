// DRAFT ONLY — DO NOT MERGE WITHOUT SAMPLE-BALLOT CHECK / PARENT REVIEW.
// VoterLens Utah: the 11 counties that had zero races in the earlier Utah drafts.
// General Election, November 3, 2026.
// Researched Oct 28-29, 2026. Draft file only; assets/ballot-expansion.js was NOT edited,
// and nothing here was pushed, deployed, published, or emailed.
// This file does NOT duplicate federal, state-legislative, statewide, or judicial-retention
// races already in the existing Utah section, and does NOT duplicate the Layton/Davis or
// St. George/Washington city guides.
// - Local school-board seats are district-dependent and are NOT included, following the
//   earlier Utah drafts' convention.
// - Certified write-in candidates are omitted, following the earlier Utah drafts' convention
//   (write-in names do not appear on the printed ballot).
// - status "Unopposed" means the candidate is the only printed candidate for that race on
//   the verified certification/sample ballot used for that county. It is NOT used where
//   the source lists a single name but the full ballot was not verified (see San Juan).
// - bio is "" where no verified bio exists — none was invented. No endorsements, no
//   invented positions.
// - San Juan candidates below carry NO party field: their names and races are corroborated
//   by two independent 2026 general-election listings, but no source verified their parties.
//   Do NOT assign parties from the endorsement-list context.
// - Counties with NO races below (Daggett, Morgan, Piute, Sanpete, Wayne) are in the GAP
//   LIST — their county races could not be verified to the build standard in this pass.
//   Nothing was guessed for them.
//
// SOURCES (official source first, per county):
// - Beaver: Notice of 2026 General Election Candidates, Beaver County Clerk/Auditor
//   Ginger McMullin, dated Sep 1, 2026 (county races list) —
//   https://www.beaver.utah.gov/DocumentCenter/View/3713/general-election-notice-20A5A210-post-09012026
//   ; Official Ballot for Beaver County, General Election Nov 3, 2026, certified by the
//   Clerk of Beaver County (parties shown as REP) —
//   https://www.beaverutahsheriff.com/DocumentCenter/View/3717/Sample-Ballot-General-2026
//   (ballot text certified by the clerk; hosted on the county sheriff's site).
// - Emery: 2026 General Election Certification, Emery County Clerk/Auditor Brenda Tuttle,
//   Aug 31, 2026 — https://emery.utah.gov/wp-content/uploads/2026/08/CandidateCertification.pdf
//   ; primary reporting corroborates the general nominees for Commissioner B (Keven A.
//   Jensen), Clerk/Auditor (Thomas Hansen), and Recorder (Danelle Farley) —
//   https://centralutahnews.com/unofficial-republican-primary-election-results-released-for-emery-county-on-june-23
//   (note: "Recoder" in the certification is a typo for Recorder).
// - Juab: Official Ballot for Juab County, General Election Nov 3, 2026, certified by the
//   Clerk of Juab County (sample ballots, repeated across precincts) —
//   https://juabcounty.gov/wp-content/uploads/2026/09/Juab_County_2026_General_Sample_Ballots-corrected.pdf
//   ; the separate Juab "2026 General Certification" PDF
//   (https://juabcounty.gov/wp-content/uploads/2026/09/2026_general_certification.pdf)
//   could NOT be text-extracted in this pass, so the sample ballot is the primary source
//   here. Primary pairings corroborate Fletcher (Commission A), Palmer (Commission B),
//   and Underwood (Sheriff) as primary winners.
// - Summit: 2026 General Election Certification, Summit County Clerk Malena Stevens,
//   Sep 2, 2026 (county offices list with parties) —
//   https://www.utah.gov/pmn/files/1483415.pdf
//   ; independent 2026 candidate list corroborating Babalis, Harte, Olson, Keyes, Stevens,
//   and Bates — https://www.organizeutah.org/ (and the same names in the Caroline Gleich
//   2026 candidate list, which labels the council seats D/E for Districts 4/5).
// - Tooele: 2026 General Election Certification, Tooele County Clerk Tracy Shaw,
//   Sep 1, 2026 (county offices list with parties) —
//   https://www.utah.gov/pmn/files/1482453.pdf
//   ; June 23, 2026 primary results corroborate Erik A. Stromberg as the District 5
//   primary winner, and county candidate-profile pages name Alison McCoy (Auditor) and
//   Tracy Shaw (Clerk) as profile-submitting candidates — partial second reproduction only.
// - San Juan (names/races only, NO parties): Underscore News, "More Than 100 Indigenous
//   Candidates Running for Local Seats in 2026" (Oct 2026) —
//   https://www.underscore.news/justice/more-than-100-indigenous-candidates-running-for-local-seats-in-2026-midterm-election/
//   ; Organize Utah 2026 down-ballot candidate list — https://www.organizeutah.org/
//   Both list Whitehat (Commission District 2), Harvey and Lameman (Commission District 3),
//   and Redhorse (Clerk/Auditor) as 2026 San Juan County candidates. No official San Juan
//   certification/sample-ballot text was extractable in this pass (county site lists a 2026
//   General Election Candidate List and sample ballots at
//   https://sanjuancountyut.gov/177/2026-Elections).
//
// GAP LIST — omitted because unverified; DO NOT GUESS:
// - Daggett: office structure only (2026 Notice of Election: Commissioner A, Commissioner B,
//   Auditor, Sheriff, all 4-year). No 2026 general candidate list found. Single-source lead
//   only: GoodParty lists Leonard Isaacson (Republican) as a filed Sheriff candidate;
//   incumbent Erik Bailey's term ends 2026. Do not draft from GoodParty alone.
// - Morgan: no Utah Morgan County general sample ballot or certification found; searches
//   returned Kentucky/Missouri Morgan County material and Tennessee Morgan County material.
//   Leads only, no official source: Shelly Hill-Worthen (Democratic, per Women's Democratic
//   Club of Utah endorsement list and Organize Utah) for County Commission B; Corey Stark
//   (Republican, per GoodParty alone) for County Sheriff. All other Morgan county offices
//   unverified. County site elections page: https://www.morgancountyutah.gov/election-information
// - Piute: official 2026 General Election Sample Ballot
//   (https://www.utah.gov/pmn/files/1491083.pdf) and 2026 General Election Candidate
//   Certification (https://www.utah.gov/pmn/files/1483967.pdf) exist on the Utah Public
//   Notice Website but could NOT be text-extracted in this pass (browser fetch returned no
//   extractable content). Single-source leads only: GoodParty lists Kali Gleave (Republican)
//   as the filed Clerk/Auditor candidate and Marty Gleave (Republican) as the filed Sheriff
//   candidate. Do not draft from GoodParty alone.
// - Sanpete: filings article (Sanpete Messenger, Mar 2026) names Clerk Linda Christiansen
//   (incumbent), Attorney Kevin Daniels (incumbent), Auditor Stacey Ann Lyon vs. Robinette
//   Benton, Sheriff Jared Buchanan vs. Trevor J. Larsen, Commission Seat A AJ Mower (later
//   certified in county commission minutes, July 7, 2026, as the duly elected Republican
//   Nominee for Commission Seat A) and Commission Seat B Jim Cheney (only filer). The
//   official 2026 General Election Certification
//   (https://www.utah.gov/pmn/files/1483373.pdf) could NOT be text-extracted in this pass,
//   so general-election opponents, parties for the Auditor/Sheriff pairings, and the full
//   county-office list are unverified. Do not draft from filings/primary canvass alone.
// - Wayne: office structure only (2026 Notice of Election,
//   https://wayne-county-ut.towncloud.website/uploads/2026-notice-of-election.pdf):
//   County Attorney, County Clerk/Auditor, two County Commissioners, County Sheriff, all
//   4-year. No 2026 general candidates found; searches returned Ohio Wayne County material.
// - San Juan PARTIAL: Sheriff (Avery Lee Olsen, single independent listing only) and
//   Assessor (William McFarland, single independent listing only) are NOT included —
//   single-source leads only. San Juan commissioners are voted by district only (per the
//   county's district structure), but whether the District 2/3 pairings below are contested
//   or unopposed is unverified, so NO status is given for San Juan races.
// - Emery REPRODUCTION GAP: Emery rests on the county certification plus primary reporting
//   for three races; no full independent reproduction of the general ballot was captured —
//   confirm against the printed ballot before merging.
// - Juab REPRODUCTION GAP: Juab rests on the clerk-certified sample ballot; the separate
//   certification PDF could not be text-extracted — confirm against the certification
//   before merging.
// - Tooele REPRODUCTION GAP: Tooele rests on the county certification plus partial
//   corroboration (primary result for District 5, profile pages for Auditor/Clerk) —
//   confirm against the printed sample ballot (Tooele County record 4597) before merging.
// - Beaver SCHOOL BOARD (omitted, district-dependent): Beaver School Board 4 Joel M. Slade
//   and Beaver School Board 5 Troy Netto appear on the ballot and on the county notice;
//   omitted here per the district-dependent school-board convention.
// - Summit SCHOOL BOARD (omitted, district-dependent): North Summit 4/5, Park City 4/5,
//   and South Summit 4/5 appear on the Summit certification; omitted here per convention.
// - Tooele SCHOOL BOARD (omitted, district-dependent): Tooele School Board 5/6/7 appear
//   on the Tooele certification; omitted here per convention.
// - Emery SCHOOL BOARD (omitted, district-dependent): Emery School Board District 4
//   James Winn and District 5 Royd F. Hatt appear on the Emery certification; omitted
//   here per convention.
// - Summit/Tooele BALLOT QUESTIONS (not offices, not drafted): Summit's West Hills
//   incorporation question and Snyderville Basin bond proposition appear on the Summit
//   certification; not drafted here.
//
[
  {group:"Beaver County offices",office:"County Commissioner — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Jonathan L. Caldwell",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Beaver County offices",office:"County Commissioner — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Brandon Yardley",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Beaver County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Ginger McMullin",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Beaver County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Cody V Black",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Beaver County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Von J. Christiansen",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Emery County offices",office:"County Commissioner — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Jordan Leonard",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Emery County offices",office:"County Commissioner — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Keven A. Jensen",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Emery County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Michael D. Olsen",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Emery County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Thomas Hansen",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Emery County offices",office:"County Recorder",does:"Records deeds and other county land documents.",candidates:[
    {name:"Danielle Farley",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Emery County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Tyson R. Huntington",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Emery County offices",office:"County Treasurer",does:"Collects and manages county funds and property-tax payments.",candidates:[
    {name:"Josie K. Stilson",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Juab County offices",office:"County Commissioner — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Dennis K. Timm",party:"Constitution",bio:""},
    {name:"J. David Fletcher",party:"Republican",bio:""}
  ]},
  {group:"Juab County offices",office:"County Commissioner — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Marty L. Palmer",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Juab County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Jared G. Rowley",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Juab County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Tanielle Callaway",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Juab County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"M. Drake Underwood",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Summit County offices",office:"County Council — District 4",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Christie Babalis",party:"Democrat",status:"Unopposed",bio:""}
  ]},
  {group:"Summit County offices",office:"County Council — District 5",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Canice Harte",party:"Democrat",status:"Unopposed",bio:""}
  ]},
  {group:"Summit County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Margaret Olson",party:"Democrat",status:"Unopposed",bio:""}
  ]},
  {group:"Summit County offices",office:"County Auditor",does:"Oversees county finances, auditing, and payroll.",candidates:[
    {name:"Cindy Keyes",party:"Democrat",status:"Unopposed",bio:""}
  ]},
  {group:"Summit County offices",office:"County Clerk",does:"Runs county elections and maintains public records.",candidates:[
    {name:"Suni Woolstenhulme",party:"Republican",bio:""},
    {name:"Malena Stevens",party:"Democrat",bio:""}
  ]},
  {group:"Summit County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Kacey Bates",party:"Democrat",status:"Unopposed",bio:""}
  ]},
  {group:"Tooele County offices",office:"County Council — District 2",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Michael Rapich",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Tooele County offices",office:"County Council — District 5",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Erik A. Stromberg",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Tooele County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Scott A. Broadhead",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Tooele County offices",office:"County Auditor",does:"Oversees county finances, auditing, and payroll.",candidates:[
    {name:"Alison H. McCoy",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Tooele County offices",office:"County Clerk",does:"Runs county elections and maintains public records.",candidates:[
    {name:"Tracy Shaw",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Tooele County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Paul J. Wimmer",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"San Juan County offices",office:"County Commission — District 2",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Terry Whitehat",bio:"",note:"Party unverified from available sources; contested/unopposed status unverified — see header gaps."}
  ]},
  {group:"San Juan County offices",office:"County Commission — District 3",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Jamie Harvey",bio:"",note:"Party unverified from available sources — see header gaps."},
    {name:"Norman Lameman",bio:"",note:"Party unverified from available sources — see header gaps."}
  ]},
  {group:"San Juan County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Daylene Ann Redhorse",bio:"",note:"Party unverified from available sources; contested/unopposed status unverified — see header gaps."}
  ]}
]
