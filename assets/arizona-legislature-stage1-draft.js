// Arizona State Legislature — STAGE 1 DRAFT (UNPUBLISHED, DO NOT DEPLOY)
// Nov 3, 2026 general election. All 30 legislative districts: 1 State Senate
// race (vote for 1) and 1 State House race (vote for up to 2) per district.
// Format matches assets/ballot-expansion.js (group / office / does /
// candidates: name, party, status, bio). To integrate: append these race
// entries to the existing `arizona` section's races array, then update that
// section's coverage, caveats and sources — do NOT overwrite the existing
// statewide races, measures, or propositions.
//
// VERIFICATION (Oct 28, 2026): candidate names and parties cross-checked
// between the Arizona Republic's Sept 29, 2026 legislative guide and the
// Rose Law Group 2026 Arizona General Election Guide (Oct 2026), with
// Ballotpedia/Wikipedia primary-result pages used to resolve conflicts.
// The Arizona Secretary of State's official candidate list is at
// https://apps.arizona.vote/electioninfo/Election/69 — that page is a
// JavaScript app whose candidate table could not be read as plain text in
// this run, so the SOS page is cited as the authoritative check for the
// parent agent to confirm against a sample ballot before any publish.
// SPELLING FLAGS (see gap list in the stage-1 report):
//  - LD3 House, No Labels: "Skibst" in Rose Law Group was a typo; correct spelling is "Skirbst"
//    (ballot-access.org debate report). Corrected to Skirbst per SOS PDF list, Oct 28, 2026.
//  - LD24 House, Republican: "Delores McLaughlin" (Rose Law Group,
//    iVoterGuide) vs "Dolores McLaughlin" (Arizona Republic). Draft uses
//    Delores.
//  - LD6 House, Green: "Brendan Trachsel" (Republic, GoodParty, AZ Green
//    Party) — Rose Law Group's "Trachel" treated as a typo.
//  - LD24 Senate Republican Frank Steele and LD13 House Democrat Jacob
//    Weinberg and LD26 House Green Hector Gomez were OMITTED by the
//    Republic guide but CONFIRMED by Rose Law Group + Ballotpedia/Wikipedia
//    primary results, and are included here.
//  - LD20 Senate (Alma Hernandez, Democrat) and LD22 Senate (Eva Diaz,
//    Democrat) and LD30 Senate (Leo Biasiucci, Republican) have only one
//    candidate listed in both guides; marked as running unopposed.
//  - Write-in candidates are not listed; voters should check their
//    official sample ballot at apps.arizona.vote.
const arizonaLegislatureStage1 = [
  {group:"State Legislature",office:"State Senate — District 1 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments. You vote in only one legislative district; all 30 are listed so you can find yours.",candidates:[
    {name:"Mark Finchem",party:"Republican",status:"Incumbent"},
    {name:"Christine Dargon",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 1 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Quang Nguyen",party:"Republican",status:"Incumbent"},
    {name:"Selina Bliss",party:"Republican",status:"Incumbent"},
    {name:"Sandy Zalecki",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 2 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Shawnna Bolick",party:"Republican",status:"Incumbent"},
    {name:"Amelia Gallitano",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 2 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Paul Carver",party:"Republican"},
    {name:"Justin Wilmeth",party:"Republican",status:"Incumbent"},
    {name:"Stephanie Simacek",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Senate — District 3 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"John Kavanagh",party:"Republican",status:"Incumbent"},
    {name:"Jeffrey Fortney",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 3 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Cody Reim",party:"Republican",status:"Incumbent"},
    {name:"George Khalaf",party:"Republican"},
    {name:"Julie Gable",party:"Democrat"},
    {name:"Richard Spargo",party:"Democrat"},
    {name:"John Skirbst",party:"No Labels"}
  ]},
  {group:"State Legislature",office:"State Senate — District 4 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Carine Werner",party:"Republican",status:"Incumbent"},
    {name:"Aaron Lieberman",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 4 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Matt Gress",party:"Republican",status:"Incumbent"},
    {name:"Pamela Carter",party:"Republican",status:"Incumbent"},
    {name:"Tammy Caputi",party:"Democrat"},
    {name:"Karen Gresham",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 5 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Christine Marsh",party:"Democrat"},
    {name:"Jason LaForest",party:"No Labels"}
  ]},
  {group:"State Legislature",office:"State House — District 5 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Sarah Liguori",party:"Democrat",status:"Incumbent"},
    {name:"Aaron Márquez",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Senate — District 6 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Jamescita Peshlakai",party:"Democrat"},
    {name:"Lloyd Johnson",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 6 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Mae Peshlakai",party:"Democrat",status:"Incumbent"},
    {name:"Ian Teller",party:"Democrat"},
    {name:"Brendan Trachsel",party:"Green"}
  ]},
  {group:"State Legislature",office:"State Senate — District 7 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Wendy Rogers",party:"Republican",status:"Incumbent"},
    {name:"Michiel Montiel",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 7 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Walt Blackman",party:"Republican",status:"Incumbent"},
    {name:"David Cook",party:"Republican"},
    {name:"Samuel Martin",party:"Democrat"},
    {name:"Richard Grayson",party:"Green"}
  ]},
  {group:"State Legislature",office:"State Senate — District 8 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Lauren Kuby",party:"Democrat",status:"Incumbent"},
    {name:"Bill Loughrige",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 8 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Janeen Connolly",party:"Democrat",status:"Incumbent"},
    {name:"Brian Garcia",party:"Democrat",status:"Incumbent"},
    {name:"Donald Hawker",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 9 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Kiana Sears",party:"Democrat",status:"Incumbent"},
    {name:"Bridget Fitzgibbons",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 9 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Lorena Austin",party:"Democrat",status:"Incumbent"},
    {name:"Jacob Martinez",party:"Democrat"},
    {name:"Bradley Bettencourt",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 10 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"David Farnsworth",party:"Republican",status:"Incumbent"},
    {name:"Blair Moses",party:"Democrat"},
    {name:"Nick Fierro",party:"Independent"}
  ]},
  {group:"State Legislature",office:"State House — District 10 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Justin Olson",party:"Republican",status:"Incumbent"},
    {name:"James Rogers",party:"Republican"},
    {name:"Brian Calaway",party:"Democrat"},
    {name:"Helen Hunter",party:"Democrat"},
    {name:"David Scott",party:"No Labels"}
  ]},
  {group:"State Legislature",office:"State Senate — District 11 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Catherine Miranda",party:"Democrat",status:"Incumbent"},
    {name:"Joshua Ayala",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 11 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Junelle Cavero",party:"Democrat",status:"Incumbent"},
    {name:"Oscar De Los Santos",party:"Democrat",status:"Incumbent"},
    {name:"Cesar Aleman",party:"Republican"},
    {name:"Joseph Dailey",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 12 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Patricia \"Patty\" Contreras",party:"Democrat"},
    {name:"Anthony Ramirez",party:"No Labels"}
  ]},
  {group:"State Legislature",office:"State House — District 12 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Stacey Travers",party:"Democrat",status:"Incumbent"},
    {name:"Armando Montero",party:"Democrat"},
    {name:"David Richardson",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 13 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Julie Willoughby",party:"Republican"},
    {name:"Kristie O'Brien",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 13 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Kevin Hartke",party:"Republican"},
    {name:"Janet Weninger",party:"Republican"},
    {name:"Racquel Armstrong",party:"Democrat"},
    {name:"Jacob Weinberg",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 14 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Mylie Biggs",party:"Republican"},
    {name:"Stephanie Walsh",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 14 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Laurin Hendrix",party:"Republican",status:"Incumbent"},
    {name:"Tyler Farnsworth",party:"Republican"},
    {name:"Mary Rose",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 15 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Jake Hoffman",party:"Republican",status:"Incumbent"},
    {name:"Jayme Accalia",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 15 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Neal Carter",party:"Republican",status:"Incumbent"},
    {name:"Michael Way",party:"Republican",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Senate — District 16 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Thomas \"T.J.\" Shope",party:"Republican",status:"Incumbent"},
    {name:"Elaine Aldrete",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 16 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Chris Lopez",party:"Republican",status:"Incumbent"},
    {name:"Teresa Martinez",party:"Republican",status:"Incumbent"},
    {name:"Julia Romero Gusse",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 17 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Christopher King",party:"Republican"},
    {name:"Edgar Soto",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 17 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Rachel Keshel",party:"Republican",status:"Incumbent"},
    {name:"John Winchester",party:"Republican"},
    {name:"Kevin Volk",party:"Democrat",status:"Incumbent"},
    {name:"Hollace Lyon",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 18 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Priya Sundareshan",party:"Democrat",status:"Incumbent"},
    {name:"Douglas Everett",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 18 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Nancy Gutierrez",party:"Democrat",status:"Incumbent"},
    {name:"Chris Mathis",party:"Democrat",status:"Incumbent"},
    {name:"Bob Dohse",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 19 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Gail Griffin",party:"Republican"},
    {name:"Bob Karp",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 19 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"David Gowan",party:"Republican"},
    {name:"Lupe Diaz",party:"Republican",status:"Incumbent"},
    {name:"Jackie O'Donnell Anderson",party:"Democrat"},
    {name:"Aiden Nichollette Swallow",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 20 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Alma Hernandez",party:"Democrat",bio:"Running unopposed."}
  ]},
  {group:"State Legislature",office:"State House — District 20 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Sally Ann Gonzales",party:"Democrat"},
    {name:"Betty Villegas",party:"Democrat",status:"Incumbent"}
  ]},
  {group:"State Legislature",office:"State Senate — District 21 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Rosanna Gabaldón",party:"Democrat",status:"Incumbent"},
    {name:"Esteban Flores",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 21 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Consuelo Hernandez",party:"Democrat",status:"Incumbent"},
    {name:"Miranda Lopez",party:"Democrat"},
    {name:"Christopher Kibbey",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 22 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Eva Diaz",party:"Democrat",bio:"Running unopposed."}
  ]},
  {group:"State Legislature",office:"State House — District 22 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Elda Luna-Nájera",party:"Democrat",status:"Incumbent"},
    {name:"Betsy Muñoz",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 23 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Brian Fernandez",party:"Democrat",status:"Incumbent"},
    {name:"Michelle Altherr",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 23 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Mariana Sandoval",party:"Democrat",status:"Incumbent"},
    {name:"Emilia Cortez",party:"Democrat"},
    {name:"Michele Peña",party:"Republican",status:"Incumbent"},
    {name:"Gary Garcia Snyder",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 24 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Analise Ortiz",party:"Democrat",status:"Incumbent"},
    {name:"Frank Steele",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 24 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Alberto Flores",party:"Democrat"},
    {name:"Lisbeth Arescurenaga",party:"Democrat"},
    {name:"Delores McLaughlin",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State Senate — District 25 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Timothy \"Tim\" Dunn",party:"Republican",status:"Incumbent"},
    {name:"Laura Huber",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 25 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Michael Carbone",party:"Republican",status:"Incumbent"},
    {name:"Nick Kupper",party:"Republican",status:"Incumbent"},
    {name:"Tiffany Byrne",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 26 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Flavio Bravo",party:"Democrat",status:"Incumbent"},
    {name:"Jim Bishop",party:"Republican"}
  ]},
  {group:"State Legislature",office:"State House — District 26 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Cesar Aguilar",party:"Democrat",status:"Incumbent"},
    {name:"Quantá Crews",party:"Democrat",status:"Incumbent"},
    {name:"Jonathan McKenna",party:"Republican"},
    {name:"Frank Roberts",party:"Republican"},
    {name:"Hector Gomez",party:"Green"}
  ]},
  {group:"State Legislature",office:"State Senate — District 27 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Kevin Payne",party:"Republican",status:"Incumbent"},
    {name:"Kyle Clayton",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 27 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Lisa Fink",party:"Republican",status:"Incumbent"},
    {name:"Tony Rivero",party:"Republican",status:"Incumbent"},
    {name:"Deborah Howard",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 28 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Frank Carroll",party:"Republican",status:"Incumbent"},
    {name:"Michael Braun",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 28 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"David Livingston",party:"Republican",status:"Incumbent"},
    {name:"Beverly Pingerelli",party:"Republican",status:"Incumbent"},
    {name:"Barbara Fike",party:"Democrat"},
    {name:"Marc Graham",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 29 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Janae Shamp",party:"Republican",status:"Incumbent"},
    {name:"Eric Stafford",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State House — District 29 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Steve Montenegro",party:"Republican",status:"Incumbent"},
    {name:"James Taylor",party:"Republican",status:"Incumbent"},
    {name:"Christine Marie Scianna",party:"Democrat"}
  ]},
  {group:"State Legislature",office:"State Senate — District 30 — 2-year term",does:"Votes on state laws and the state budget; confirms the Governor's appointments.",candidates:[
    {name:"Leo Biasiucci",party:"Republican",bio:"Running unopposed."}
  ]},
  {group:"State Legislature",office:"State House — District 30 — 2-year term (vote for up to 2)",does:"Votes on state laws and the state budget. Vote for up to two candidates.",candidates:[
    {name:"Mike Gannuscio",party:"Republican"},
    {name:"David Rose",party:"Republican"},
    {name:"Brian McMahan",party:"Democrat"}
  ]}
];
