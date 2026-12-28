// The 2027 book list and weekly goals. Keep each id the same so saved check-offs still match.
const PLAN={
 "books": [
  {
   "author": "Herman Melville",
   "classic": true,
   "color": 0,
   "from": 1,
   "goal": "Pleasure",
   "id": "moby",
   "title": "Moby-Dick",
   "to": 4,
   "type": "Fiction"
  },
  {
   "author": "Richard McElreath",
   "classic": false,
   "color": 1,
   "from": 1,
   "goal": "Learning",
   "id": "rethinking",
   "short": "Statistical Rethinking",
   "title": "Statistical Rethinking (ch. 2–8)",
   "to": 12,
   "type": "Nonfiction"
  },
  {
   "author": "George Eliot",
   "classic": true,
   "color": 5,
   "from": 5,
   "goal": "Pleasure",
   "id": "middlemarch",
   "title": "Middlemarch",
   "to": 12,
   "type": "Fiction"
  },
  {
   "author": "Daron Acemoglu and James A. Robinson",
   "classic": false,
   "color": 3,
   "from": 1,
   "goal": "Learning",
   "id": "mastery",
   "title": "Why Nations Fail",
   "to": 1,
   "type": "Nonfiction"
  },
  {
   "author": "Alfred Lansing",
   "classic": true,
   "color": 4,
   "from": 2,
   "goal": "Pleasure",
   "id": "endurance",
   "title": "Endurance",
   "to": 2,
   "type": "Nonfiction"
  },
  {
   "author": "Charles Portis",
   "classic": true,
   "color": 2,
   "from": 2,
   "goal": "Pleasure",
   "id": "truegrit",
   "title": "True Grit",
   "to": 2,
   "type": "Fiction"
  },
  {
   "author": "Charles Dickens (audio)",
   "classic": true,
   "color": 5,
   "from": 3,
   "goal": "Pleasure",
   "id": "expectations",
   "title": "Great Expectations",
   "to": 3,
   "type": "Fiction"
  },
  {
   "author": "Philip Tetlock and Dan Gardner",
   "classic": false,
   "color": 2,
   "from": 3,
   "goal": "Learning",
   "id": "superforecasting",
   "title": "Superforecasting",
   "to": 3,
   "type": "Nonfiction"
  },
  {
   "author": "Haruki Murakami",
   "classic": false,
   "color": 4,
   "from": 4,
   "goal": "Pleasure",
   "id": "running",
   "short": "What I Talk About … Running",
   "title": "What I Talk About When I Talk About Running",
   "to": 4,
   "type": "Nonfiction"
  },
  {
   "author": "Virginia Woolf",
   "classic": true,
   "color": 1,
   "from": 4,
   "goal": "Pleasure",
   "id": "dalloway",
   "title": "Mrs Dalloway",
   "to": 4,
   "type": "Fiction"
  },
  {
   "author": "Rob Fitzpatrick",
   "classic": false,
   "color": 3,
   "from": 5,
   "goal": "Learning",
   "id": "momtest",
   "title": "The Mom Test",
   "to": 5,
   "type": "Nonfiction"
  },
  {
   "author": "Amor Towles",
   "classic": false,
   "color": 0,
   "from": 6,
   "goal": "Pleasure",
   "id": "lincoln",
   "title": "The Lincoln Highway",
   "to": 6,
   "type": "Fiction"
  },
  {
   "author": "马伯庸",
   "classic": false,
   "color": 2,
   "from": 6,
   "goal": "Pleasure",
   "id": "taibai",
   "title": "太白金星有点烦",
   "to": 6,
   "type": "Fiction"
  },
  {
   "author": "Frederick Gilbert / Melody Wilding",
   "classic": false,
   "color": 5,
   "from": 7,
   "goal": "Learning",
   "id": "speaking",
   "short": "Speaking Up / Managing Up",
   "title": "Speaking Up / Managing Up (pick one)",
   "to": 7,
   "type": "Nonfiction"
  },
  {
   "author": "Vladimir Nabokov",
   "classic": true,
   "color": 4,
   "from": 7,
   "goal": "Pleasure",
   "id": "palefire",
   "title": "Pale Fire",
   "to": 7,
   "type": "Fiction"
  },
  {
   "author": "Giuseppe Tomasi di Lampedusa",
   "classic": true,
   "color": 1,
   "from": 8,
   "goal": "Pleasure",
   "id": "leopard",
   "title": "The Leopard",
   "to": 8,
   "type": "Fiction"
  },
  {
   "author": "Cormac McCarthy",
   "classic": false,
   "color": 3,
   "from": 8,
   "goal": "Pleasure",
   "id": "horses",
   "title": "All the Pretty Horses",
   "to": 8,
   "type": "Fiction"
  },
  {
   "author": "Paulette Jiles",
   "classic": false,
   "color": 2,
   "from": 9,
   "goal": "Pleasure",
   "id": "news",
   "title": "News of the World",
   "to": 9,
   "type": "Fiction"
  },
  {
   "author": "Chip Huyen",
   "classic": false,
   "color": 0,
   "from": 9,
   "goal": "Learning",
   "id": "aieng",
   "title": "AI Engineering",
   "to": 9,
   "type": "Nonfiction"
  },
  {
   "author": "Bram Stoker",
   "classic": true,
   "color": 3,
   "from": 10,
   "goal": "Pleasure",
   "id": "dracula",
   "title": "Dracula",
   "to": 10,
   "type": "Fiction"
  },
  {
   "author": "Antti Ilmanen",
   "classic": false,
   "color": 4,
   "from": 10,
   "goal": "Learning",
   "id": "ilmanen",
   "title": "Investing Amid Low Expected Returns",
   "to": 10,
   "type": "Nonfiction"
  },
  {
   "author": "John Williams",
   "classic": true,
   "color": 1,
   "from": 11,
   "goal": "Pleasure",
   "id": "butcher",
   "title": "Butcher's Crossing",
   "to": 11,
   "type": "Fiction"
  },
  {
   "author": "Benjamín Labatut",
   "classic": false,
   "color": 5,
   "from": 11,
   "goal": "Pleasure",
   "id": "labatut",
   "title": "When We Cease to Understand the World",
   "to": 11,
   "type": "Fiction"
  },
  {
   "author": "Claire Keegan",
   "classic": false,
   "color": 0,
   "from": 12,
   "goal": "Pleasure",
   "id": "small",
   "title": "Small Things Like These",
   "to": 12,
   "type": "Fiction"
  }
 ],
 "goals": [
  {
   "book": "moby",
   "due": "2027-01-10",
   "id": "moby-01-10",
   "text": "Ch. 1–9"
  },
  {
   "book": "rethinking",
   "due": "2027-01-10",
   "id": "rethinking-01-10",
   "text": "Ch. 2: garden of forking data"
  },
  {
   "book": "mastery",
   "due": "2027-01-10",
   "id": "mastery-01-10",
   "text": "Preface, ch. 1–3"
  },
  {
   "book": "moby",
   "due": "2027-01-17",
   "id": "moby-01-17",
   "text": "Ch. 10–18"
  },
  {
   "book": "rethinking",
   "due": "2027-01-17",
   "id": "rethinking-01-17",
   "text": "Ch. 2: globe tossing, grid approximation"
  },
  {
   "book": "mastery",
   "due": "2027-01-17",
   "id": "mastery-01-17",
   "text": "Ch. 4–5"
  },
  {
   "book": "moby",
   "due": "2027-01-24",
   "id": "moby-01-24",
   "text": "Ch. 19–27"
  },
  {
   "book": "rethinking",
   "due": "2027-01-24",
   "id": "rethinking-01-24",
   "text": "Ch. 2: globe model in PyMC"
  },
  {
   "book": "mastery",
   "due": "2027-01-24",
   "id": "mastery-01-24",
   "text": "Ch. 6–7"
  },
  {
   "book": "moby",
   "due": "2027-01-31",
   "id": "moby-01-31",
   "text": "Ch. 28–35"
  },
  {
   "book": "rethinking",
   "due": "2027-01-31",
   "id": "rethinking-01-31",
   "text": "Catch-up: ch. 2"
  },
  {
   "book": "mastery",
   "due": "2027-01-31",
   "id": "mastery-01-31",
   "text": "Ch. 8–9"
  },
  {
   "book": "moby",
   "due": "2027-02-07",
   "id": "moby-02-07",
   "text": "Ch. 36–43"
  },
  {
   "book": "rethinking",
   "due": "2027-02-07",
   "id": "rethinking-02-07",
   "text": "Ch. 3: sampling, intervals"
  },
  {
   "book": "mastery",
   "due": "2027-02-07",
   "id": "mastery-02-07",
   "text": "Ch. 10–12"
  },
  {
   "book": "moby",
   "due": "2027-02-14",
   "id": "moby-02-14",
   "text": "Ch. 44–52"
  },
  {
   "book": "rethinking",
   "due": "2027-02-14",
   "id": "rethinking-02-14",
   "text": "Ch. 3: predictive checks, exercises"
  },
  {
   "book": "mastery",
   "due": "2027-02-14",
   "id": "mastery-02-14",
   "text": "Ch. 13–15 (finish)"
  },
  {
   "book": "endurance",
   "due": "2027-02-14",
   "id": "endurance-02-14",
   "text": "First half"
  },
  {
   "book": "moby",
   "due": "2027-02-21",
   "id": "moby-02-21",
   "text": "Ch. 53–60"
  },
  {
   "book": "rethinking",
   "due": "2027-02-21",
   "id": "rethinking-02-21",
   "text": "Ch. 4: Gaussian model of height"
  },
  {
   "book": "endurance",
   "due": "2027-02-21",
   "id": "endurance-02-21",
   "text": "Second half (finish)"
  },
  {
   "book": "moby",
   "due": "2027-02-28",
   "id": "moby-02-28",
   "text": "Ch. 61–68"
  },
  {
   "book": "rethinking",
   "due": "2027-02-28",
   "id": "rethinking-02-28",
   "text": "Catch-up: ch. 3 and 4 so far"
  },
  {
   "book": "truegrit",
   "due": "2027-02-28",
   "id": "truegrit-02-28",
   "text": "Whole book"
  },
  {
   "book": "moby",
   "due": "2027-03-07",
   "id": "moby-03-07",
   "text": "Ch. 69–77"
  },
  {
   "book": "rethinking",
   "due": "2027-03-07",
   "id": "rethinking-03-07",
   "text": "Ch. 4: choosing priors"
  },
  {
   "book": "expectations",
   "due": "2027-03-07",
   "id": "expectations-03-07",
   "text": "Ch. 1–15"
  },
  {
   "book": "moby",
   "due": "2027-03-14",
   "id": "moby-03-14",
   "text": "Ch. 78–86"
  },
  {
   "book": "rethinking",
   "due": "2027-03-14",
   "id": "rethinking-03-14",
   "text": "Ch. 4: linear regression"
  },
  {
   "book": "expectations",
   "due": "2027-03-14",
   "id": "expectations-03-14",
   "text": "Ch. 16–30"
  },
  {
   "book": "superforecasting",
   "due": "2027-03-14",
   "id": "superforecasting-03-14",
   "text": "Ch. 1–4"
  },
  {
   "book": "moby",
   "due": "2027-03-21",
   "id": "moby-03-21",
   "text": "Ch. 87–95"
  },
  {
   "book": "rethinking",
   "due": "2027-03-21",
   "id": "rethinking-03-21",
   "text": "Ch. 4: polynomials, splines"
  },
  {
   "book": "expectations",
   "due": "2027-03-21",
   "id": "expectations-03-21",
   "text": "Ch. 31–45"
  },
  {
   "book": "superforecasting",
   "due": "2027-03-21",
   "id": "superforecasting-03-21",
   "text": "Ch. 5–8"
  },
  {
   "book": "moby",
   "due": "2027-03-28",
   "id": "moby-03-28",
   "text": "Ch. 96–103"
  },
  {
   "book": "rethinking",
   "due": "2027-03-28",
   "id": "rethinking-03-28",
   "text": "Catch-up: ch. 4 exercises"
  },
  {
   "book": "expectations",
   "due": "2027-03-28",
   "id": "expectations-03-28",
   "text": "Ch. 46–59 (finish)"
  },
  {
   "book": "superforecasting",
   "due": "2027-03-28",
   "id": "superforecasting-03-28",
   "text": "Ch. 9–12 (finish)"
  }
 ]
};
