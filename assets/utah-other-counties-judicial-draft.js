// DRAFT ONLY — DO NOT MERGE WITHOUT REVIEW.
// VoterLens Utah: remaining-county offices + statewide judicial retentions
// General Election, November 3, 2026.
// Researched October 28, 2026. Draft file only; assets/ballot-expansion.js was NOT edited,
// and nothing here was pushed, deployed, or published.
//
// SCOPE:
// - Part (A): Countywide partisan offices for the 12 of the 23 remaining counties whose
//   2026 general-election candidate lists could be verified against an official county
//   source (certification / publication sample ballot / county candidate page) AND at
//   least one independent reproduction. The other 11 counties are in the GAP LIST below.
//   Salt Lake, Utah, Davis, Weber, Washington, and Cache counties are handled by a
//   separate worker and are NOT duplicated here.
// - Part (B): Statewide judicial retentions only (Utah Supreme Court + Court of Appeals).
//   District, Juvenile, and Justice Court retentions vary by district/county and are
//   out of scope for this draft.
// - Local school-board seats are district-dependent and are NOT included.
// - Certified write-in candidates are omitted, following the existing utah: section's
//   convention (write-in names do not appear on the printed ballot).
// - Statewide measures (Amendments A and B) and federal/state-legislative races are
//   already in the existing utah: section and are NOT duplicated here.
// - status "Unopposed" means the candidate is the only printed candidate for that race
//   on the verified ballot/certification. status "Incumbent" is used ONLY where a source
//   explicitly says so (Duchesne incumbents per Basin Now; Iron Commission Seat A per
//   the Real Impact guide). bio is "" where no verified bio exists — none was invented.
// - Candidates whose party could not be verified have NO party field and carry a note
//   saying so; see the GAP LIST.
//
// SOURCES (per county, official source first):
// - Box Elder: Publication ballot, certified by the Box Elder County Clerk, General
//   Election Nov 3, 2026 — https://www.utah.gov/pmn/files/1494871.pdf
// - Carbon: County candidate information page (official, with per-candidate status
//   annotations) — https://www.carbon.utah.gov/candidate-information/ ; 2026 Notice of
//   Election (Local) — https://www.carbon.utah.gov/wp-content/uploads/2025/11/2026-NOTICE-OF-ELECTION-Local.pdf
// - Duchesne: Basin Now, "What's on Duchesne County's general election ballot"
//   (Oct 2026) — https://www.basinnow.com/what-s-on-duchesne-county-s-general-election-ballot/
//   ; Duchesne County notice of election (offices) —
//   https://duchesne.utah.gov/gov/elected-officials/clerk-auditor/elections-home/election-public-notices/
// - Garfield: Publication ballot, certified by the Garfield County Clerk —
//   https://www.garfield.utah.gov/files/assets/garfieldcout/v/1/documents/auditor-clerk/26gutgar_publication_2_watermark.pdf
//   and https://www.utah.gov/pmn/files/1493593.pdf
// - Grand: 2026 General Election Certification, Clerk/Auditor Gabriel Woytek, Aug 31, 2026 —
//   http://www.grandcountyutah.net/DocumentCenter/View/25854/2026-Grand-General-Election-Certification
// - Iron: County candidate information page — https://www.ironcountyut.gov/clerk/candidate-information
//   ; Real Impact Cedar City Iron County General Election 2026 Voter Information Guide —
//   https://realimpactcedarcity.com/iron-county-general-election-2026-voter-information-guide/
//   ; Iron County GOP midterm guide Oct 27, 2026 — https://ironcountygop.org/2026/10/27/midterm-voting-guide/
// - Kane: Kane County Commission Notice of November 3, 2026 General Election (sample-ballot
//   text), posted Sep 1, 2026, edited Sep 8, 2026 — https://www.utah.gov/pmn/sitemap/notice/1105593.html
//   ; Kane County elections page declaration list — https://kane.utah.gov/311/Elections
// - Millard: General Election Certification of County Candidates, Clerk Marki Rowley,
//   Aug 31, 2026, amended Sep 21, 2026 —
//   https://millardcounty.gov/wp-content/uploads/2026/09/General-Election-Certification-of-Election-COUNTY.pdf
//   and https://www.utah.gov/pmn/files/1481673.pdf
// - Rich: 2026 General Election Certification, Clerk Anneliesa Peart, Sep 28, 2026 —
//   https://www.richcounty.gov/wp-content/uploads/2026-General-Election-Certification-with-Candidates-and-LGO-Attachment.pdf
// - Sevier: Publication ballot, certified by the Clerk of Sevier County —
//   https://www.utah.gov/pmn/files/1494267.pdf (ballot-column OCR is jumbled; county-office
//   names/parties cross-checked against incumbents and the June 23 primary ballot);
//   sheriff corroborated by GoodParty — https://goodparty.org/elections/ut/sevier-county/position/county-sheriff
// - Uintah: Official Sample Ballot, certified by the Clerk of Uintah County —
//   https://www.utah.gov/pmn/files/1484353.pdf
// - Wasatch: Weber County Hive Wasatch County 2026 voter guide, drawn from the Wasatch
//   County Clerk/Auditor's 2026 General Election Certification and Write-In Candidate
//   Certification — https://weber-county-hive.github.io/candidates2026/Wasatch-County-2026-Voter-Guide.pdf
// - Judicial retentions: Ballotpedia News Oct 13, 2026 —
//   https://news.ballotpedia.org/2026/10/13/utah-supreme-court-justice-jill-pohlman-faces-a-retention-vote-amid-rulings-on-redistricting/
//   ; utah.news 2026 midterms page — https://utah.news/midterms (JPEC: Meets or Exceeds,
//   12-0, for all seven); existing Layton/St. George pathways in ballot-expansion.js list
//   the same seven names; Millard County certification retention list corroborates.
//   Justice Diana Hagen was scheduled but resigned in May 2026 after the Legislature
//   announced an independent investigation — she is NOT on the ballot. Some county 2026
//   notices of election still say "2 Supreme Court" retentions; the correct 2026 number
//   is 1 Supreme Court + 6 Court of Appeals. Judge Matthew L. Bell (Fifth District Court)
//   is WITHDRAWN and is a district judge, not a statewide retention — NOT included.
//
// GAP LIST — omitted because unverified; DO NOT GUESS:
// - Beaver: only the June 23, 2026 Republican primary ballot
//   (https://www.utah.gov/pmn/files/1426353.pdf) and a Sep 30, 2026 logistics notice were
//   found. 2026 filers (Commission A: Tammy Pearson, Jonathan L. Caldwell; Sheriff: Cody V
//   Black, Dunn Alisa Jr.; Commission B: Brandon Yardley; Attorney: Von J. Christiansen;
//   Clerk/Auditor: Ginger McMullin) are primary filers; general-election winners unverified.
// - Daggett: no 2026 general candidate list found. Single-source lead only: GoodParty lists
//   Leonard Isaacson (Republican) as a filed Sheriff candidate; incumbent Erik Bailey's
//   term ends 2026. Do not draft from GoodParty alone.
// - Emery: only the June 23, 2026 Republican primary reporting (Commissioner B: Keven A
//   Jensen led Kevin Butler, David H Sebring; Clerk/Auditor: Thomas Hansen led Mack Robinson;
//   Recorder: Danelle Farley led Karen Richards) and a general-election voter notice were
//   found. General winners, parties, and the full county-office list unverified.
// - Juab: offices on the ballot are Commission Seats A and B, Attorney, Clerk/Auditor,
//   Sheriff (all 4-year). The official "2026 General Certification" PDF exists at
//   https://juabcounty.gov/wp-content/uploads/2026/09/2026_general_certification.pdf but
//   could not be text-extracted in this pass; the Apr 30, 2026 certification post covers
//   the PRIMARY ballot, not the general. Primary pairings (Commission A: Chris L Memmott
//   vs. J. David Fletcher; Commission B: Marty L. Palmer vs. Kevin C Snow; Sheriff: M. Drake
//   Underwood vs. Chris Painter) do not establish general winners.
// - Morgan: no Utah Morgan County general sample ballot or certification found; searches
//   returned Kentucky/Missouri Morgan County material and GoodParty position pages with
//   no 2026 general candidates. County site elections page:
//   https://www.morgancountyutah.gov/election-information
// - Piute: official 2026 General Election Sample Ballot
//   (https://www.utah.gov/pmn/files/1491083.pdf) and 2026 General Election Candidate
//   Certification (https://www.utah.gov/pmn/files/1483967.pdf) exist on the Utah Public
//   Notice Website (public body 1791) but could not be text-extracted in this pass.
//   Single-source lead only: GoodParty lists Kali Gleave (Republican) as the filed
//   Clerk/Auditor candidate (current term 2023-2026). Do not draft from GoodParty alone.
// - San Juan: county site lists a 2026 General Election Candidate List and 25 precinct
//   sample ballots (https://sanjuancountyut.gov/177/2026-Elections) but the linked
//   documents did not yield extractable candidate text in this pass. Weak leads only
//   (no parties/opponents verified): Clerk/Auditor Daylene Ann Redhorse, Commission
//   District 2 Terry Whitehat, Commission District 3 Jamie Harvey and Norman Lameman,
//   Sheriff Avery Lee Olsen, Assessor William McFarland. San Juan commissioners are
//   voted by district only, but whether that structure still applies in 2026 is unverified.
// - Sanpete: filings article (Sanpete Messenger, Mar 2026) names Clerk Linda Christiansen
//   (incumbent), Attorney Kevin Daniels (incumbent), Auditor Stacey Ann Lyon vs. Robinette
//   Benton, Sheriff Jared Buchanan vs. Trevor J. Larsen, Commission Jim Cheney (only filer)
//   and an open seat (Scott Bartholomew not seeking reelection). The official 2026 General
//   Election Certification exists at https://www.utah.gov/pmn/files/1483373.pdf but could
//   not be text-extracted in this pass. The July 7, 2026 primary canvass names winners
//   Linda Hanks (State School Board 14) and AJ Mower (commission race, seat unverified)
//   but does not resolve the Auditor/Sheriff primaries. Do not draft from filings alone.
// - Summit: office structure only (2026 Notice of Election,
//   https://www.utah.gov/pmn/sitemap/notice/1040763.html): County Council Districts 4 and 5,
//   County Attorney, County Auditor, County Clerk, County Sheriff, all 4-year. Candidates
//   unverified.
// - Tooele: office structure only (2026 Notice of Election,
//   https://cms3.revize.com/revize/tooelecountyut/Noticeofelections.pdf?t=202511181337550&t=202511181337550):
//   County Council Districts 2 and 5, County Attorney, County Auditor, County Clerk, County
//   Sheriff, all 4-year. County candidate-profile pages name Alison McCoy (County Auditor)
//   and Tracy Shaw (County Clerk) as profile-submitting candidates, but opponents and
//   parties are unverified; the "2026 General Election Sample Ballot" (record 4597) and
//   "2026 Official General Election Certification — Combined final" (record 4497) at
//   https://tooeleco.gov/departments/elections/notices.php were not text-extracted.
// - Wayne: office structure only (2026 Notice of Election,
//   https://wayne-county-ut.towncloud.website/uploads/2026-notice-of-election.pdf):
//   County Attorney, County Clerk/Auditor, two County Commissioners, County Sheriff, all
//   4-year. Candidates unverified.
// - PARTY GAPS (candidates included with no party field — verify before merging):
//   Garfield County Attorney Jared Patrick Brems; Kane Commission Seat A Matthew Fisher;
//   Rich Sheriff Thomas Keith Wahlberg; Iron Sheriff Ken Carpenter, Iron County Attorney
//   Chad Dotson, Iron County Clerk Jonathan Whittaker, Iron County Auditor Lucas A. Little;
//   Duchesne County Clerk/Auditor Chelise Curtis and Duchesne Sheriff Rick Coil.
// - DUCHESNE SEAT GAP: Basin Now confirms incumbents Tracy Killian and Gregory Miles hold
//   the two Commission seats, but which seat letter (A vs. B) belongs to which candidate is
//   unverified, so both entries below are titled "County Commission" with a note. A
//   secondary listing gives the Clerk/Auditor surname as "Jessen" (Chelise Jessen); the
//   Oct 2026 Basin Now article says "Chelise Curtis" — Curtis is used here, surname and
//   party to be confirmed.
// - DUCHESNE PARTY NOTE: Killian, Miles, and Foote are listed Republican in a secondary
//   listing (citizensuccess.com), not in the Basin Now article — confirm against the ballot.
// - CARBON REPRODUCTION GAP: Carbon rests on the county's own candidate page + notice;
//   no independent reproduction beyond the county source was captured — confirm against
//   the printed ballot before merging.
// - RICH ATTORNEY GAP: Rich County's Nov 20, 2025 notice of election listed County Attorney
//   among offices to be filled, but the Sep 28, 2026 certification's county list shows only
//   Commissioner A/B, Clerk/Auditor, and Sheriff. No Rich County Attorney race is included
//   until a candidate is verified.
// - IRON SHERIFF NOTE: Pedro Garcia and Shane Womack (Disqualified) appear on the county
//   candidate page, but the Real Impact guide states Ken Carpenter is "the only candidate
//   on the General Election ballot for Iron County Sheriff" — Garcia is NOT included.
// - IRON COMMISSION NOTE: Seat C (Ken Robinson) is NOT up in 2026 per the Real Impact
//   guide — not included. Bruce McDonald (Seat A primary candidate) is NOT on the general
//   ballot.
// - MILLARD EXCLUSIONS: Shauna Nelson withdrew (Seat A); Felipe "Phil" Diaz filed for Seat B
//   but is NOT on the certification; Patrick Bryant Bennett filed for Sheriff but is NOT on
//   the certification — none are included.
// - KANE EXCLUSIONS: Cary Reese (Seat A), Kelly Lamb and Matthew Cox (Seat B), and Martin
//   Hepworth (Clerk/Auditor) filed but are NOT on the general sample — not included.
// - CARBON EXCLUSIONS: Larry G Jensen (Commissioner, out in primary), Oran Stainbrook
//   (Commissioner/Surveyor, withdrawn), Christine F Watkins (out in primary), Shawn Addley
//   (Sheriff, withdrawn), Nickolas Parker (out in convention), TJ Robertson (out in primary)
//   — none are included.
// - WASATCH WRITE-INS (omitted per convention): certified write-ins Shawn Taylor and Jami
//   Hewlett (Council Seat A) and Alex Folmer (Council Seat C).
// - BOX ELDER: no Assessor, Recorder, Treasurer, or Surveyor race appears on the 2026
//   publication ballot extract — none added.
// - UINTAH NOTE (not an office, not drafted): the Uintah ballot also carries County Ballot
//   Question Proposition #9 on adopting the Council-Manager form of government.
//
[
  {group:"Box Elder County offices",office:"County Clerk",does:"Runs county elections and maintains public records.",candidates:[
    {name:"Marla Young",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Box Elder County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Douglas H Christensen",party:"Unaffiliated",bio:""},
    {name:"Mike Allred",party:"Republican",bio:""},
    {name:"Allan L Shinney",party:"Unaffiliated",bio:""},
    {name:"Chad Hayman",party:"Unaffiliated",bio:""}
  ]},
  {group:"Box Elder County offices",office:"County Commissioner — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Alan Williams",party:"Unaffiliated",bio:""},
    {name:"Vance Smith",party:"Republican",bio:""}
  ]},
  {group:"Box Elder County offices",office:"County Commissioner — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Nathan Tueller",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Box Elder County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Blair Wardle",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Box Elder County offices",office:"County Auditor",does:"Oversees county finances, auditing, and payroll.",candidates:[
    {name:"Shirlene Larsen",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Carbon County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Seth Marsing",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Carbon County offices",office:"County Commissioner",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Daniel Campbell",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Carbon County offices",office:"County Commissioner/Surveyor",does:"Sets county policy, budgets, and property-tax rates; oversees county surveying.",candidates:[
    {name:"Kourtney Cox",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Carbon County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Christian B. Bryner",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Carbon County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Frankie Tapia",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Duchesne County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Stephen Foote",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Duchesne County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Chelise Curtis",status:"Incumbent",bio:"",note:"Party unverified from available sources; a secondary listing gives the surname as Jessen — confirm against the printed ballot."}
  ]},
  {group:"Duchesne County offices",office:"County Commission",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Tracy Killian",party:"Republican",status:"Incumbent",bio:"",note:"Seat letter (A/B) unverified — see header gaps."}
  ]},
  {group:"Duchesne County offices",office:"County Commission",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Gregory Miles",party:"Republican",status:"Incumbent",bio:"",note:"Seat letter (A/B) unverified — see header gaps."}
  ]},
  {group:"Duchesne County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Rick Coil",status:"Unopposed",bio:"",note:"Party unverified from available sources."}
  ]},
  {group:"Garfield County offices",office:"County Commission — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Richard G Birch",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Garfield County offices",office:"County Commission — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"David Burnes Tebbs",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Garfield County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Jared Patrick Brems",bio:"",note:"Party not shown in the ballot extract — verify before merging."},
    {name:"Barry L. Huntington",party:"Republican",bio:""}
  ]},
  {group:"Garfield County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Kylee Orton",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Garfield County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Eric Houston",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Grand County offices",office:"County Commission — At-Large",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Rory Paxman",party:"Unaffiliated",bio:""},
    {name:"Neal D. Herbert",party:"Unaffiliated",bio:""}
  ]},
  {group:"Grand County offices",office:"County Commission — District 4",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Diego Velasquez",party:"Unaffiliated",bio:""},
    {name:"Shalee Holland",party:"Unaffiliated",bio:""}
  ]},
  {group:"Grand County offices",office:"County Commission — District 5",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Mike McCurdy",party:"Republican",bio:""},
    {name:"Everett Hildenbrandt",party:"Unaffiliated",bio:""}
  ]},
  {group:"Grand County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Jamison Tyler Wiggins",party:"Unaffiliated",bio:""},
    {name:"Jim Winder",party:"Unaffiliated",bio:""}
  ]},
  {group:"Grand County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Gabriel Woytek",party:"Unaffiliated",bio:""},
    {name:"Kenneth G. Minor",party:"Unaffiliated",bio:""}
  ]},
  {group:"Grand County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Stephen J. Stocks",party:"Unaffiliated",status:"Unopposed",bio:""}
  ]},
  {group:"Iron County offices",office:"County Commission — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Mike Bleak",party:"Republican",status:"Incumbent",bio:""}
  ]},
  {group:"Iron County offices",office:"County Commission — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"K. Rand Bettridge",party:"Republican",bio:""},
    {name:"Wesley B. Curtis",party:"Unaffiliated",bio:""}
  ]},
  {group:"Iron County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Ken Carpenter",status:"Unopposed",bio:"",note:"Party unverified from available sources."}
  ]},
  {group:"Iron County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Chad Dotson",status:"Unopposed",bio:"",note:"Party unverified from available sources."}
  ]},
  {group:"Iron County offices",office:"County Clerk",does:"Runs county elections and maintains public records.",candidates:[
    {name:"Jonathan Whittaker",status:"Unopposed",bio:"",note:"Party unverified from available sources."}
  ]},
  {group:"Iron County offices",office:"County Auditor",does:"Oversees county finances, auditing, and payroll.",candidates:[
    {name:"Lucas A. Little",status:"Unopposed",bio:"",note:"Party unverified from available sources."}
  ]},
  {group:"Kane County offices",office:"County Commission — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Matthew Fisher",bio:"",note:"Party not shown in the sample-ballot extract — verify before merging."},
    {name:"Patty Kubeja",party:"Republican",bio:""}
  ]},
  {group:"Kane County offices",office:"County Commission — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Celeste Meyeres",party:"Republican",bio:""},
    {name:"Bo Folsom",party:"Democrat",bio:""}
  ]},
  {group:"Kane County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Jeff Stott",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Kane County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Chameill Lamb",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Kane County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Tracy Glover",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Millard County offices",office:"County Commission — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Kevin Morris",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Millard County offices",office:"County Commission — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Louis Howard Quackenbush II",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Millard County offices",office:"County Assessor — 2-year term",does:"Values taxable property, administers exemptions and appeals, and helps collect and distribute property taxes.",candidates:[
    {name:"Hollie Miller",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Millard County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Elise W. A. Harris",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Millard County offices",office:"County Auditor",does:"Oversees county finances, auditing, and payroll.",candidates:[
    {name:"Bonnie L Pfaff",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Millard County offices",office:"County Clerk",does:"Runs county elections and maintains public records.",candidates:[
    {name:"Marki Rowley",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Millard County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Steve O'Camb",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Rich County offices",office:"County Commissioner — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Bill Cox",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Rich County offices",office:"County Commissioner — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Simeon B Weston",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Rich County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Anneliesa Peart",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Rich County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Thomas Keith Wahlberg",bio:"",note:"Party not shown in the certification extract — verify before merging."},
    {name:"Dale Stacey",party:"Republican",bio:""}
  ]},
  {group:"Sevier County offices",office:"County Commission — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Jed J Maxwell",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Sevier County offices",office:"County Commission — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Greg L Jensen",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Sevier County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"S Casey W. Jewkes",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Sevier County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Steven C Wall",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Sevier County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Nathan J. Curtis",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Uintah County offices",office:"County Commission — Seat A",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Keith G. Campbell",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Uintah County offices",office:"County Commission — Seat B",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Joe McKea",party:"Republican",bio:""},
    {name:"Ronald K Richards",party:"Constitution",bio:""}
  ]},
  {group:"Uintah County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Nathan Rawlings",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Uintah County offices",office:"County Clerk-Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Margie Shewell",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Uintah County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Steve Labrum",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Wasatch County offices",office:"County Council — Seat A (at-large)",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Rachel Kahler",party:"Republican",bio:""},
    {name:"Robert Duncan McNeill",party:"Democrat",bio:""}
  ]},
  {group:"Wasatch County offices",office:"County Council — Seat C",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Erik K. Rowland",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Wasatch County offices",office:"County Council — Seat F",does:"Sets county policy, budgets, and property-tax rates.",candidates:[
    {name:"Michael Murphy",party:"Republican",bio:""},
    {name:"Joseph A. Tugaw",party:"Democrat",bio:""}
  ]},
  {group:"Wasatch County offices",office:"County Attorney",does:"Prosecutes criminal cases and advises county government.",candidates:[
    {name:"Lauren Forsyth",party:"Democrat",bio:""},
    {name:"Jon Woodard",party:"Republican",bio:""}
  ]},
  {group:"Wasatch County offices",office:"County Clerk/Auditor",does:"Runs county elections and oversees county finances and auditing.",candidates:[
    {name:"Michelle Kellogg",party:"Republican",status:"Unopposed",bio:""}
  ]},
  {group:"Wasatch County offices",office:"County Sheriff",does:"Runs county law enforcement, the jail, and search and rescue.",candidates:[
    {name:"Jeremy M. Hales",party:"Republican",bio:""},
    {name:"Paul Moore",party:"Unaffiliated",bio:""}
  ]},
  {group:"Utah judiciary — retention",office:"Utah Supreme Court — retention",does:"Retention vote: vote YES to keep the justice in office or NO to remove.",candidates:[
    {name:"Jill M. Pohlman",status:"Retention vote",bio:"Justice of the Supreme Court of Utah.",note:"The ballot directs voters to Judges.Utah.gov for the Judicial Performance Evaluation Commission's recommendations."}
  ]},
  {group:"Utah judiciary — retention",office:"Utah Court of Appeals — retention (6 judges)",does:"Retention vote: vote YES to keep the judge in office or NO to remove.",candidates:[
    {name:"Amy Jo Oliver",status:"Retention vote",bio:"Judge of the Utah Court of Appeals.",note:"See Judges.Utah.gov for JPEC recommendations."},
    {name:"David Ned Mortensen",status:"Retention vote",bio:"Judge of the Utah Court of Appeals.",note:"See Judges.Utah.gov for JPEC recommendations."},
    {name:"Gregory Keith Orme",status:"Retention vote",bio:"Judge of the Utah Court of Appeals.",note:"See Judges.Utah.gov for JPEC recommendations."},
    {name:"John David Luthy",status:"Retention vote",bio:"Judge of the Utah Court of Appeals.",note:"See Judges.Utah.gov for JPEC recommendations."},
    {name:"Michele M. Christiansen Forster",status:"Retention vote",bio:"Judge of the Utah Court of Appeals.",note:"See Judges.Utah.gov for JPEC recommendations."},
    {name:"Ryan M. Harris",status:"Retention vote",bio:"Judge of the Utah Court of Appeals.",note:"See Judges.Utah.gov for JPEC recommendations."}
  ]}
]
