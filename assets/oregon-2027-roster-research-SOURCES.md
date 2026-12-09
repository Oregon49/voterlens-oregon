# 2027 Oregon Legislature — Roster Research: Sources & Caveats

Research date: **December 9, 2026**. Companion file:
`oregon-2027-roster-research.json` (60 House + 30 Senate = 90 seats).

## Certification status — READ FIRST

**NOTHING in this roster is certified yet.** The Oregon Secretary of State
certifies the November 3, 2026 general election results on **December 10,
2026** (ORS 254.555). As of the research date (Dec 9), all 90 seats rest on
**unofficial returns** posted by the Secretary of State at
results.oregonvotes.gov (latest posting cited: Nov 28, 2026), cross-checked
against at least two independent sources per seat.

- Seats verified from certified results: **0 of 90**
- Seats verified from unofficial returns (2+ sources each): **90 of 90**
- Seats unverified / guessed: **0**
- **Action required: re-verify every elected seat against the certified
  results after Dec 10, 2026, before publishing.**

## Sources used

1. **Oregon Secretary of State — election results**
   `results.oregonvotes.gov` (unofficial returns) and
   `sos.oregon.gov/elections/pages/current-election.aspx` (certification date:
   Dec 10; "Election results are unofficial until they are certified").
   Used as the primary vote source, via the SOS feed and via Yamhill County
   News' Nov 28, 2026 posting of the SOS numbers.
2. **Wikipedia — "2026 Oregon House of Representatives election"** and
   **"2026 Oregon State Senate election"** (district-overview tables of
   incumbents vs. elected members). Winner names cross-checked against
   sources 1, 3, and 4. Note: the margin column in the House article mixes
   2026 margins with prior-election margins for some districts — margins
   were NOT copied from it (see HD-22 below).
3. **Yamhill County News — "Legislators"** (`yamconews.com/oregon-legislative-session/legislators/`,
   updated Nov 28, 2026): an independent 90-person roster of the expected
   2027 Legislature built from the Legislature's 2026 OLIS roster plus the
   SOS unofficial results, with vote shares for members-elect. Agreed with
   Wikipedia on all 90 names and parties.
4. **Oregon Legislature (OLIS) — Senate roster and chronological
   legislators list** (`oregonlegislature.gov`): confirms holdover senators,
   leadership (Wagner, Starr, Fahey, Bowman, Elmer), and 2025 appointments
   (Bunch, Wise, Rieke Smith, Neron Misslin).
5. **Oregon Blue Book — State Senators by District**
   (`sos.oregon.gov/blue-book/.../senate-district.aspx`): confirms holdover
   senators. Caveat: it misspells SD-23 as "Khan Pham"; the Legislature
   roster and all election sources use "Khanh Pham".
6. **MultiState Elections — Oregon 2026 results** (`multistate.us`): vote
   counts/shares confirming the Senate races and the three flips.
7. **Vote Smart** (`justfacts.votesmart.org`): confirms the 15 Senate winners.
8. **Salem Statesman Journal, Nov 11, 2026** — HD-22 (Muñoz declares
   victory; Legaspi conceded Nov 9) and HD-21 (Welsh declared victory over
   Mannix).
9. **Oregon Voters' Pamphlet, Nov 3, 2026, and Oregon Capital Chronicle**
   — HD-52 winner's ballot name is "Hank Sanders" (see below).
10. **Oregon Public Broadcasting** — Rep. Cyrus Javadi's Sept 2025 switch
    from Republican to Democratic Party.

Ballotpedia's 2026 Oregon House/Senate election pages were consulted as a
reference during research; the per-seat cross-checks above (SOS + Wikipedia +
YCN + OLIS) already give two or more independent sources per seat, so
Ballotpedia citations were not duplicated into every seat record.

## Party makeup (unofficial)

- House: **39 D – 21 R** (was 37 D – 23 R). Senate: **19 D – 11 R** (was 18 D – 12 R).
- Incoming (newly elected, take office Jan 11, 2027): **15** — 9 House, 6 Senate.
- Returning: **75** — 51 House re-elected, 9 Senate re-elected, 15 Senate holdovers
  (seats not on the 2026 ballot; terms run to Jan 2029).
- No 2027 member holds a seat by appointment alone, so no seat carries
  status "appointed". Five sitting members were appointed mid-term in 2025
  and then won election, so they are classified "returning" with the
  appointment noted in the JSON: Matt Bunch (HD-51), Lamar Wise (HD-48),
  Sue Rieke Smith (HD-26), Mari Watanabe (HD-34), and Courtney Neron Misslin
  (SD-13).

## Seats that flipped (3 — all R to D)

- **HD-21:** Michael Welsh (D) defeated incumbent Rep. Kevin Mannix (R);
  Welsh 54.8% in unofficial returns. Only legislative incumbent to lose.
- **HD-52:** Hank Sanders (D) beat Scott Hege (R), 54.0%; open seat
  (Rep. Jeff Helfrich ran for SD-26).
- **SD-11:** Virginia Stapleton (D) beat Tracy Cramer (R), 56.3%; open seat
  (Sen. Kim Thatcher barred from re-election under Measure 113).

## Uncertain / close / contested seats

**None uncertain.** No seat is within recount range and no contest or
recount was found for any legislative race as of Dec 9, 2026. Closest
margins in unofficial returns:

- **SD-16:** Courtney Bangs (R) 50.5% vs Rachel Armitage (D) 45.1% — 5.4
  points. Closest Senate race; not close enough to be in doubt.
- **SD-26:** Jeff Helfrich (R) 53.1% vs Nicole Bassett (D) 46.7%.
- **HD-52:** Hank Sanders (D) 54.0–54.5% vs Scott Hege (R) ~45.3%.
- **HD-21:** Michael Welsh (D) 54.8% vs Kevin Mannix (R).

All other races were decided by 6+ points or were unopposed/uncontested in
practice. The only reason any seat is flagged at all is that certification
is still pending (Dec 10).

## Corrections and traps found during research

- **HD-22 is NOT close in 2026.** Wikipedia's overview table shows a 0.77%
  margin for HD-22 — that is the **2024** margin (Muñoz vs Tracy Cramer,
  decided by 34 votes). In 2026 Muñoz beat Noemi Legaspi 61.7%–38.1%
  (SOS feed, Dec 9, 2026) and Legaspi conceded Nov 9. Do not use the
  Wikipedia margin column for HD-22, HD-26, HD-48, or HD-51 — those entries
  carry prior officeholders' margins, as the article's own footnotes say.
- **HD-52 winner is "Hank Sanders", not "Henry Sanders."** Some aggregators
  list "Henry Sanders". The ballot, the official Voters' Pamphlet, his
  campaign, and the Oregon Capital Chronicle all use Hank Sanders. He was
  also cross-nominated by the Independent Party of Oregon (listed
  Democrat/Independent in the pamphlet); party is recorded as D.
- **SD-23 is "Khanh Pham", not "Khan Pham."** The Blue Book misspells it.
- **"Sarah McDonald" (HD-16) is Sarah Finger McDonald; "Shannon Isadore"
  (HD-33) is Shannon Jones Isadore; "Gregory Smith" (HD-57) is Greg Smith;
  "Michael W Sugar" (HD-40) is Michael Sugar; "Denise D Krause" (SD-3) is
  Denise Krause; "Myrna A Munoz" (SD-15) is Myrna Muñoz.** Full names as
  used on the Legislature's roster were preferred.
- **Taking office vs. session start.** New members' terms begin **Monday,
  Jan 11, 2027** (second Monday in January; Or. Const. Art. IV, §4). The
  2027 regular session convenes **Tuesday, Jan 19, 2027** (ORS 171.010).
  Some sources (e.g., the Hank Sanders bio page) give Jan 19 as the
  "assuming office" date — that is the session convening date, not the
  term start. The JSON uses Jan 11, 2027.
- **HD-11 anchor verified.** Ken Jackola (R) 67.8% vs Ivan Maluski (D) in
  unofficial returns (YCN/SOS), matching the ~68%/32% early returns. Jami
  Cate remains the HD-11 representative until Jan 11, 2027.
- **SD-6 anchor verified.** Jack Tibbetts (R) won the May 2026 Republican
  primary over Jami Cate (10,964 to 9,503) and the Nov 3 general with
  60.9% vs Sierrah Williams (D).
- **Measure 113 disqualifications.** Sens. Cedric Hayden (SD-6), Kim
  Thatcher (SD-11), and Suzanne Weber (SD-16) were barred from seeking
  re-election; all three seats were open in 2026.

## What still needs doing

1. After Dec 10, 2026 certification: re-check all 75 elected seats against
   the certified SOS results and update the `certification` field in the
   JSON (0 certified → 75 certified; the 15 holdover senators are unaffected
   by certification).
2. Confirm the Speaker (Julie Fahey) and Senate President (Rob Wagner)
   elections when the 84th Assembly organizes on Jan 11, 2027 — leadership
   is expected to continue but is not settled until the organizing vote.
3. Watch for any post-certification contest filing (none known as of Dec 9).
