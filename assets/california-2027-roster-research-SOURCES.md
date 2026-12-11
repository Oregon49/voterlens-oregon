# California 2027 Legislature roster — sources and corrections log

Research date: **December 10, 2026**. Companion file:
`assets/california-2027-roster-research.json` (same shape as
`assets/oregon-2027-roster-research.json` on branch `preview-2026-12-09`).

## Certification status — read first

- **California Secretary of State certifies the Nov 3, 2026 general election
  Statement of Vote on December 11, 2026** (Cal. Elec. Code §15501; SOS 2026
  general election page). As of this writing (Dec 10) **no certified results
  exist**.
- County elections officials certified final results **Dec 3, 2026** and
  transmitted them to the SOS **Dec 4, 2026**. The SOS results portal carries
  those final tallies labelled **unofficial**.
- Consequence: **all 100 seats decided Nov 3, 2026 (80 Assembly + 20
  even-numbered Senate) are marked uncertified — do not publish as final.**
  Every winner below is nevertheless confirmed as seated by the official
  Legislature rosters (new session convened Dec 7, 2026), except AD-32
  (see below). No vote share is given anywhere in the JSON, because no
  certified results exist yet.
- **Re-verify against the certified Statement of Vote after Dec 11, 2026
  before publishing.**

## Sources consulted (all accessed Dec 10, 2026)

1. **California Secretary of State — General Election, November 3, 2026**
   (certification calendar: counties certify Dec 3; SOS certifies Dec 11)
   https://www.sos.ca.gov/elections/upcoming-elections/general-election-november-3-2026
2. **California Secretary of State — Election Night Results portal**
   (unofficial tallies updated from county reports Dec 3, 2026; "The
   Secretary of State will certify the results on December 11, 2026")
   https://electionresults.sos.ca.gov/
3. **California State Assembly — official member roster** (2027–28 session;
   header: democrat 68, republican 11, vacant 1; AD-32 listed "Vacant")
   https://www.assembly.ca.gov/assemblymembers
4. **California State Senate — official senator roster** (2027–28 session;
   all 40 senators listed)
   https://www.senate.ca.gov/senators
5. **Wikipedia — 2026 California State Assembly election**
   (summary-by-district table + per-district results, citing SOS returns;
   seats won 68 D / 12 R; 8 Democratic gains)
   https://en.wikipedia.org/wiki/2026_California_State_Assembly_election
6. **Wikipedia — 2026 California State Senate election**
   (summary-by-district table + per-district results; seats won 16 D / 4 R
   of the 20 even districts; seats after 32 D / 8 R)
   https://en.wikipedia.org/wiki/2026_California_State_Senate_election
7. **Wikipedia — California State Senate** (members-by-district table for the
   2027–28 session; used to map the 20 odd-district holdovers to districts,
   cross-checked against the senate.ca.gov roster names)
   https://en.wikipedia.org/wiki/California_State_Senate
8. **Wikipedia — California State Assembly** (2027–28 composition 68 D / 12 R)
   https://en.wikipedia.org/wiki/California_State_Assembly
9. **Poliwave — California State Assembly live results** (SOS-sourced
   per-district tallies; used as a second tally source for winners)
   https://www.poliwave.com/us/live/midterms-2026/california/state-house?unit=06021&level=county
10. **Vote Smart — 2026 California State Legislative General Election**
    (won/lost per candidate; second confirmation of winners)
    https://justfacts.votesmart.org/election/2026/L/CA/2026-state-legislative?party=52?stageId=_removed_
11. **KGET-TV Bakersfield, Dec 8, 2026** — "Kern County, Central Valley
    lawmakers sworn in at Sacramento ceremony — except Assemblymember-elect
    David Couch" (AD-32 not sworn in Dec 7)
    https://bsky.app/profile/kgetnews.bsky.social/post/3n46h5qxkck2m
    (KGET social post summarising the Dec 8 article)
12. **JoinCalifornia — David Couch** ("Couch was not sworn in on the first
    day of session (due to illness)")
    http://www.joincalifornia.com/candidate/15135
13. **KGET-TV Bakersfield, Dec 10, 2026** — Couch to attend his final Kern
    County Board of Supervisors meeting before heading to Sacramento
    (via syndication: https://www.norfolkherald.com/stories/supervisor-david-couch-to-say-his-final-farewell-to-kern-county-before-leaving-for-state-assembly,2333971)
14. **GovBuddy — "New California Legislators Sworn In Dec. 7, 2026"**
    (20 new Assembly members; 8 seats flipped R to D: AD 7, 33, 36, 47, 58,
    70, 72, 74; 12 same-party successions)
    https://www.govbuddy.com/legislative-tracking/new-california-legislators-sworn-in-december-7-2026/

## How the sources were used

- **Winners (100 elected seats):** SOS final unofficial tallies (source 2,
  via sources 5/6/9/10 which reproduce them) **and** the official
  Legislature rosters (sources 3/4), which already seat the winners. The two
  agree on all 100 names, districts, and parties.
- **Holdovers (20 odd Senate districts):** senate.ca.gov roster (source 4)
  for names + Wikipedia Senate members table (source 7) for district mapping.
  The two agree on all 20.
- **County-registrar third source:** not needed — the SOS tallies and the
  official rosters agreed on every seat. The one place they diverge (AD-32,
  below) is a seating question, not a vote-count question, and is resolved
  by recording both facts.
- **No vote shares** are given in the JSON: the task rule is vote share only
  from certified results, and certification is Dec 11.

## Corrections log — every place the drafts were wrong or incomplete

The three draft files list the two general-election candidates per district
(with incumbents marked). They name **no winners**. All winners below were
determined from the sources above.

### Assembly drafts (`california-assembly-1-40-draft.js`,
### `california-assembly-41-80-draft.js`)

1. **AD-32 — vacancy the draft cannot show (most important).** Draft lists
   only David Couch (correct: he was unopposed and won). But Couch was **not
   sworn in Dec 7, 2026 due to illness** (sources 11, 12), and the official
   Assembly roster lists **District 32 as VACANT as of Dec 10, 2026**
   (source 3). The JSON records Couch as the elected incoming member with a
   prominent vacancy note and counts the seated Assembly as 68 D / 11 R /
   1 vacant. Do not publish him as seated until the roster shows him.
2. **AD-34 — name.** Draft: "Charles Frederick Hughes". Verified form:
   **"Charles Hughes"** (official roster: "Hughes, Charles F.";
   Wikipedia: "Charles Hughes"). The middle name "Frederick" appears in no
   other source; dropped to the verified form.
3. **AD-3 — missing context, not a wrong name.** Draft lists Belza vs
   Johansson with no incumbent marked — correct as drawn, because the seat
   was **vacant**: James Gallagher (R) resigned in 2026 after election to
   the U.S. House in a special election. Winner: **Dom Belza (R)**.
   Context added in the JSON note.
4. **Name-form standardisations (draft spellings not wrong, roster/ballot
   short form used):** AD-8 "David Jariustokaeutulelei Tangipa" →
   "David Tangipa"; AD-33 "Hipolito Angel Cerros" → "Hipolito Cerros"
   (roster: "Cerros, Hipolito A."); AD-15 roster spells "Ávila Farías"
   (accents); AD-54 roster spells "González"; AD-62 roster lists
   "Solache Jr., José Luis" (ballot form "José Luis Solache" used).
5. **Winners the drafts did not name — Assembly flips (8, all R to D):**
   AD-7 Amy Slavensky (beat incumbent Josh Hoover), AD-33 Hipolito Cerros
   (beat incumbent Alexandra Macedo, the Assembly Republican leader),
   AD-36 Ida Obeso-Martinez (beat incumbent Jeff Gonzalez), AD-47 Leila
   Namvar (beat incumbent Greg Wallis), AD-58 Clarissa Cervantes (beat
   incumbent Leticia Castillo), AD-70 Paula Swift (beat incumbent Tri Ta),
   AD-72 Chris Kluwe (open seat; Diane Dixon ran for Orange County Board
   of Supervisors), AD-74 Sergio Farias (beat incumbent Laurie Davies).
6. **Winners the drafts did not name — Assembly open seats (12 more):**
   AD-12 Jackie Elward (Connolly ran for Senate), AD-27 Brian Pacheco
   (Soria ran for Senate), AD-31 Annalisa Perea (Arambula ran for Fresno
   City Council), AD-35 Andrae Gonzales (Bains ran for U.S. House),
   AD-42 Deborah Klein Lopez (Irwin term-limited, ran for U.S. House),
   AD-65 Ayanna Davis (Gipson term-limited, ran for Board of
   Equalization), AD-66 Paul Seo (Muratsuchi term-limited, ran for
   Superintendent of Public Instruction), AD-67 Mark Pulido (Quirk-Silva
   term-limited), AD-68 Jessie Lopez (Valencia ran for Senate), plus
   AD-3 Belza, AD-32 Couch, AD-34 Hughes (see items 1–3).
7. **All other Assembly districts:** the draft candidate pairs were
   correct; the incumbent (where marked) won re-election in every district
   except the eight flips above. Unopposed re-elections confirmed:
   AD-4 Aguiar-Curry, AD-8 Tangipa, AD-22 Alanis.

### Senate draft (`california-senate-draft.js`)

8. **SD-4 — missing context, not a wrong name.** Draft lists only the two
   general-election candidates (Brandon vs Duarte). It omits that incumbent
   **Marie Alvarado-Gil (R) was eliminated in the June primary** and did
   not reach the general. Winner: **Alexandra Duarte (R)**. Context added
   in the JSON note.
9. **Winners the draft did not name — Senate (10 incoming):** SD-2 Damon
   Connolly (McGuire termed out, ran for U.S. House), SD-4 Duarte (see
   item 8), SD-10 Scott Sakakihara (Wahab ran for U.S. House), SD-12
   Nathan Magsig (Grove termed out, ran for Board of Equalization),
   SD-14 Esmeralda Soria (Caballero termed out, ran for treasurer),
   SD-24 Brian Goldsmith (Allen termed out, ran for insurance
   commissioner), SD-26 Sara Hernandez (Durazo ran for LA County Board of
   Supervisors), SD-34 Avelino Valencia (Umberg termed out, ran for Board
   of Equalization), SD-36 Chris Duncan (**FLIP R to D**, beat incumbent
   Tony Strickland), SD-40 Mara Elliott (**FLIP R to D**, open seat; Brian
   Jones termed out).
10. **Senate draft covers only the 20 even-numbered districts.** The 20
    odd-numbered holdovers were added from sources 4 and 7: SD-1 Megan
    Dahle (R), SD-3 Christopher Cabaldon (D), SD-5 Jerry McNerney (D),
    SD-7 Jesse Arreguín (D), SD-9 Tim Grayson (D), SD-11 Scott Wiener (D),
    SD-13 Josh Becker (D), SD-15 Dave Cortese (D), SD-17 John Laird (D),
    SD-19 Rosilicie Ochoa Bogh (R), SD-21 Monique Limón (D, President pro
    tempore), SD-23 Suzette Martinez Valladares (R), SD-25 Sasha Renée
    Pérez (D), SD-27 Henry Stern (D), SD-29 Eloise Reyes (D), SD-31
    Sabrina Cervantes (D), SD-33 Lena Gonzalez (D), SD-35 Laura Richardson
    (D), SD-37 Steven Choi (R), SD-39 Akilah Weber (D).

## Discrepancy flagged (not a draft error)

- Wikipedia's California State Assembly page lists the session-start
  composition as **68 D / 12 R / 0 vacant**, while the live official
  Assembly roster (source 3, crawled Dec 10) lists **68 D / 11 R /
  1 vacant**. The difference is AD-32: Wikipedia counts Couch as seated
  from Dec 7; the official roster shows the seat vacant because illness
  kept him from the swearing-in. **The official roster governs seated
  status**; the JSON records both the elected result (Couch, R) and the
  vacant seated status.

## Thin sourcing / open items

- **No seat rests on certified results** (certification Dec 11, 2026 —
  tomorrow). Re-verify all 100 elected seats against the certified
  Statement of Vote before publishing; vote shares may be added only then.
- **Closest race:** SD-6, Roger Niello (R) re-elected over Sean Frame (D)
  by a narrow margin in the unofficial tallies. Winner identity is not in
  doubt — Niello is seated and listed as Senate Minority Leader — but the
  exact margin awaits certification.
- **AD-32:** the only seat not seated. Watch the Assembly roster for
  Couch's swearing-in (expected after his final Kern County Board meeting,
  week of Dec 14, per KGET Dec 10) and update the note when it happens.
- **No other seat is unverified or thinly sourced.** Every name, district,
  and party is confirmed by at least two independent sources (SOS tallies
  via Wikipedia/Poliwave/Vote Smart + the official Legislature roster).
