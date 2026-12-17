export type SceneId =
  | "cave"
  | "ziggurat"
  | "nile"
  | "columns"
  | "pattern"
  | "dome"
  | "observatory"
  | "gears"
  | "orbits";

export type ChapterId =
  | "prehistory"
  | "rivers"
  | "greece"
  | "patterns"
  | "renaissance"
  | "enlightenment"
  | "industrial"
  | "modern"
  | "now";

export type Milestone = {
  id: string;
  scene: SceneId;
  chapter: ChapterId;
  label: string;
  title: string;
  people: string;
  place: string;
  formula?: string;
  summary: string;
  uses: string;
};

export type Chapter = {
  id: ChapterId;
  name: string;
  span: string;
};

export const chapters: Chapter[] = [
  { id: "prehistory", name: "Deep prehistory", span: "Before writing" },
  { id: "rivers", name: "River civilizations", span: "Mesopotamia & Egypt" },
  { id: "greece", name: "Greece & Alexandria", span: "The age of proof" },
  { id: "patterns", name: "Asia, Islam & medieval Europe", span: "Place value & algebra" },
  { id: "renaissance", name: "Renaissance", span: "Seeing and solving" },
  { id: "enlightenment", name: "Scientific revolution", span: "Change and chance" },
  { id: "industrial", name: "The long nineteenth century", span: "New geometries" },
  { id: "modern", name: "Twentieth century", span: "Limits and machines" },
  { id: "now", name: "Since 1995", span: "Proof in the open" },
];

export const sceneLabel: Record<SceneId, string> = {
  cave: "Cave light",
  ziggurat: "Mesopotamia",
  nile: "Ancient Egypt",
  columns: "The Mediterranean",
  pattern: "Manuscript age",
  dome: "Florence",
  observatory: "Observatories",
  gears: "Iron and brass",
  orbits: "The contemporary sky",
};

export const milestones: Milestone[] = [
  {
    id: "lebombo",
    scene: "cave",
    chapter: "prehistory",
    label: "c. 43,000–35,000 BCE",
    title: "The Lebombo bone",
    people: "Unknown makers in southern Africa",
    place: "Lebombo Mountains",
    summary:
      "A baboon fibula carved with 29 notches is one of the oldest objects that looks like a tally. Twenty-nine is roughly a lunar month. Nobody can prove what was being counted.",
    uses: "If it tracked the Moon, it helped people anticipate dark nights and seasonal change. Even if it only counted days or game, it is quantity kept outside of memory — the beginning of a record.",
  },
  {
    id: "ishango",
    scene: "cave",
    chapter: "prehistory",
    label: "c. 20,000 years ago",
    title: "The Ishango bone",
    people: "Unknown makers near the Semliki River",
    place: "Ishango, on Lake Edward",
    summary:
      "Notches are grouped in clusters. Some researchers see doubling or a lunar count; bolder claims about prime numbers are not settled. Grouped counting, far older than cities, is the solid fact.",
    uses: "A camp could keep track of people, animals, or days without relying on one person’s memory. Grouping is already a kind of arithmetic: it turns a pile into something you can compare.",
  },
  {
    id: "tokens",
    scene: "ziggurat",
    chapter: "rivers",
    label: "c. 8000–3500 BCE",
    title: "Clay tokens become numbers",
    people: "Temple keepers of Mesopotamia; the token theory is especially associated with Denise Schmandt-Besserat",
    place: "Mesopotamia",
    summary:
      "Small clay shapes stood for sheep, jars of grain, or oil. Sealed inside a clay ball, they were a receipt you could not quietly alter. Pressing the shapes into the surface started to replace the objects themselves.",
    uses: "Temples and traders needed to know what was owed, stored, and paid. A token is a contract you can hold. Out of that bookkeeping grow both writing and the first numerals.",
  },
  {
    id: "sexagesimal",
    scene: "ziggurat",
    chapter: "rivers",
    label: "c. 2000 BCE",
    title: "Counting by sixties",
    people: "Babylonian scribes",
    place: "Southern Mesopotamia",
    formula: "60 = 2^{2}\\cdot 3\\cdot 5",
    summary:
      "Babylonian mathematics used a place-value system based on 60, written with only two wedge shapes. Sixty splits cleanly by 2, 3, 4, 5, and 6, so pieces of an hour, a degree, or a ration stayed tidy.",
    uses: "Scribes predicted the sky, divided the day, surveyed fields, and split goods. Sixty minutes and 360 degrees are still with us because this system was too useful to die.",
  },
  {
    id: "moscow",
    scene: "nile",
    chapter: "rivers",
    label: "c. 1850 BCE",
    title: "The cut-off pyramid",
    people: "An unknown Egyptian scribe",
    place: "Egypt",
    formula: "V=\\frac{h}{3}\\left(a^{2}+ab+b^{2}\\right)",
    summary:
      "The Moscow Mathematical Papyrus gives the volume of a pyramid with the top cut flat. That is the shape of a stone course, a ramp, or a grain heap. The formula is the one still taught for a truncated pyramid.",
    uses: "Egypt moved enormous amounts of stone and grain. Knowing the volume meant knowing the labor, the rations, and whether a granary would last the season.",
  },
  {
    id: "plimpton",
    scene: "ziggurat",
    chapter: "rivers",
    label: "c. 1800 BCE",
    title: "Plimpton 322",
    people: "Old Babylonian scribes",
    place: "Probably Larsa",
    formula: "a^{2}+b^{2}=c^{2}",
    summary:
      "A clay tablet lists number triples that fit the rule later named for Pythagoras. It is not a Greek proof. Most scholars read it as a working table of exact right triangles, centuries before the famous Greek school.",
    uses: "Likely a teaching text for scribes, and possibly a helper for laying out fields, walls, and ramps that had to meet at a right angle.",
  },
  {
    id: "rhind",
    scene: "nile",
    chapter: "rivers",
    label: "c. 1650 BCE",
    title: "The Rhind Papyrus",
    people: "The scribe Ahmes, copying an older text",
    place: "Egypt",
    formula: "A=\\left(\\frac{8}{9}d\\right)^{2}",
    summary:
      "Ahmes wrote that he was copying a scroll already old in his time. It is a handbook of unit fractions, areas, and practical problems. Its rule for the area of a circle is a quietly good approximation of π, hidden inside the fraction 8/9.",
    uses: "After the Nile flood erased field boundaries, surveyors rebuilt them. The same arithmetic shared grain, computed slopes of stonework (the seked), and kept temple accounts honest.",
  },
  {
    id: "right-triangle",
    scene: "columns",
    chapter: "greece",
    label: "c. 1800–500 BCE",
    title: "The right-triangle rule",
    people: "Babylonian scribes; Baudhayana in India; the Pythagorean school; the Zhoubi tradition in China",
    place: "Mesopotamia, India, Greece, and China",
    formula: "a^{2}+b^{2}=c^{2}",
    summary:
      "The same relationship appears in several cultures. Babylon had numerical triples. The Sulba Sutras in India used the rule to build ritual altars with exact right angles. The Pythagoreans in Greece are tied to the proof tradition, whether or not Pythagoras wrote it down. A Chinese classic discusses it too.",
    uses: "Rope-stretchers pulled a 3–4–5 triangle to square the corner of a field, a temple, or a pyramid. Builders still check a corner this way.",
  },
  {
    id: "euclid",
    scene: "columns",
    chapter: "greece",
    label: "c. 300 BCE",
    title: "Euclid’s Elements",
    people: "Euclid",
    place: "Alexandria",
    formula: "\\gcd(a,b)=\\gcd(b, a \\bmod b)",
    summary:
      "Thirteen books start from a handful of assumptions and build geometry and number theory by proof. Among the results: an algorithm for the greatest common divisor, and a proof that the primes never run out.",
    uses: "For two thousand years this was the model of careful reasoning, taught to surveyors, architects, astronomers, and students. The parallel postulate inside it later opened the door to entirely new geometries.",
  },
  {
    id: "archimedes",
    scene: "columns",
    chapter: "greece",
    label: "c. 250 BCE",
    title: "Archimedes traps a circle",
    people: "Archimedes of Syracuse",
    place: "Syracuse and Alexandria",
    formula: "\\frac{223}{71} < \\pi < \\frac{22}{7}",
    summary:
      "By squeezing a circle between polygons, Archimedes trapped π between two fractions. He also found the area under a parabola, the volume and surface of a sphere, and the laws of levers and of floating bodies.",
    uses: "Levers and pulleys moved ships and siege engines. The buoyancy principle is the “eureka” story: was the king’s crown pure gold? His bounds on π were accurate enough for engineering for a very long time.",
  },
  {
    id: "eratosthenes",
    scene: "columns",
    chapter: "greece",
    label: "c. 240 BCE",
    title: "The size of the Earth",
    people: "Eratosthenes of Cyrene",
    place: "Alexandria",
    summary:
      "At noon on the solstice the Sun stood overhead in Syene and cast a shadow in Alexandria. From that angle and the distance between the cities, Eratosthenes estimated the circumference of the Earth — and came strikingly close. He also left the sieve that lists primes.",
    uses: "A planet with a measured size is a place you can map. Geographers, calendar makers, and much later navigators inherited the idea that the world is a number, not just a story.",
  },
  {
    id: "apollonius",
    scene: "columns",
    chapter: "greece",
    label: "c. 200 BCE",
    title: "Slices of a cone",
    people: "Apollonius of Perga",
    place: "Perga and Alexandria",
    formula: "\\frac{x^{2}}{a^{2}}+\\frac{y^{2}}{b^{2}}=1",
    summary:
      "Apollonius named the ellipse, the parabola, and the hyperbola as slices of a cone, and pushed their geometry far past what the astronomy of his day required. The ellipse equation above is the later algebraic portrait of one of his curves.",
    uses: "The curves waited. They became planetary orbits, telescope mirrors, bridge arches, whisper galleries, and the paths of thrown stones.",
  },
  {
    id: "ptolemy",
    scene: "columns",
    chapter: "greece",
    label: "c. 150 BCE – 150 CE",
    title: "Chords of the sky",
    people: "Hipparchus of Nicaea; Claudius Ptolemy",
    place: "Rhodes and Alexandria",
    summary:
      "Hipparchus built early trigonometric tables from chords of a circle. Ptolemy’s Almagest turned them into a machine for predicting planets. The Earth sits at the center of his model — wrong about that, extraordinarily useful for calculation.",
    uses: "Calendars, navigation, eclipse prediction, and the astrology of the time all ran on these tables. Sine and cosine are their descendants.",
  },
  {
    id: "nine-chapters",
    scene: "pattern",
    chapter: "patterns",
    label: "c. 100 BCE – 263 CE",
    title: "The Nine Chapters",
    people: "Anonymous Han scholars; Liu Hui, whose commentary is dated 263 CE",
    place: "China",
    summary:
      "The Nine Chapters on the Mathematical Art is a practical encyclopedia: fractions, proportions, areas, right triangles, and systems of linear equations solved on a counting board in a way close to Gaussian elimination. Liu Hui later supplied explanations and a sharper value of π.",
    uses: "Taxes, fair exchange of grain, canals, and civil engineering. The counting rods were a spreadsheet made of sticks.",
  },
  {
    id: "aryabhata",
    scene: "pattern",
    chapter: "patterns",
    label: "499 CE",
    title: "Place value and a turning Earth",
    people: "Aryabhata",
    place: "India",
    formula: "\\pi \\approx 3.1416",
    summary:
      "The Aryabhatiya handles huge numbers in a place-value system and states a value of π good to four decimal places. It also treats the Earth as rotating, and eclipses as shadows rather than a creature swallowing the Sun.",
    uses: "Astronomical tables set the calendar and the timing of ritual. The numeral habits in this tradition are the ones the rest of the world eventually adopted.",
  },
  {
    id: "brahmagupta",
    scene: "pattern",
    chapter: "patterns",
    label: "628 CE",
    title: "Zero becomes a number",
    people: "Brahmagupta",
    place: "Rajasthan, India",
    formula: "a+0=a,\\quad a\\times 0=0",
    summary:
      "A dot or an empty place had already been used as a placeholder. Brahmagupta wrote rules for calculating with zero and with negative numbers — debts against fortunes. Division by zero he did not fully settle. Ordinary arithmetic still refuses it.",
    uses: "Account books, astronomical numbers both huge and tiny, and any sum in which “nothing” has to be written down and still behave. Without zero, place value collapses.",
  },
  {
    id: "khwarizmi",
    scene: "pattern",
    chapter: "patterns",
    label: "c. 820",
    title: "Algebra",
    people: "Muhammad ibn Musa al-Khwarizmi",
    place: "Baghdad, House of Wisdom",
    formula: "x^{2}+10x=39",
    summary:
      "His book on al-jabr, “restoration,” shows how to move terms across an equation and complete the square. Another work spread the Indian decimal numerals through the Islamic world. His name gives us the word algorithm.",
    uses: "Inheritance shares under legal rules, dividing land, and trade. The new digits, and the methods that traveled with them, slowly replaced Roman numerals across much of Eurasia.",
  },
  {
    id: "khayyam",
    scene: "pattern",
    chapter: "patterns",
    label: "c. 1070",
    title: "Cubics, drawn rather than solved",
    people: "Omar Khayyam",
    place: "Persia",
    summary:
      "Khayyam classified cubic equations and solved them by intersecting conics — geometry doing the work that algebraic formulas would do centuries later. He also helped build a solar calendar of remarkable accuracy.",
    uses: "A calendar is agriculture and administration: when to tax, when to plant, when a year begins. The cubic work widened the theory of equations past the quadratic toolbox.",
  },
  {
    id: "fibonacci",
    scene: "pattern",
    chapter: "patterns",
    label: "1202",
    title: "Numerals for merchants",
    people: "Leonardo of Pisa (Fibonacci). The sequence is older: Pingala, Virahanka, and Hemachandra in India",
    place: "Pisa, after study in North Africa",
    formula: "F_{n}=F_{n-1}+F_{n-2}",
    summary:
      "Liber Abaci taught European merchants the Hindu–Arabic digits. One exercise, about multiplying rabbits, made a sequence famous in Europe that Indian poets had already used for centuries to count rhythms.",
    uses: "Currency exchange, interest, and cargo. The digits made commercial arithmetic practical. Much later the sequence turned up in growth, searching, and spiral forms.",
  },
  {
    id: "qin",
    scene: "pattern",
    chapter: "patterns",
    label: "1247",
    title: "Remainders and hidden numbers",
    people: "Qin Jiushao; the core remainder rule is older, in the Sunzi Suanjing",
    place: "Song China",
    formula: "x \\equiv a \\pmod{m}",
    summary:
      "If you know what is left over when a number is grouped by several different sizes, you can often recover the number. Qin’s Mathematical Treatise in Nine Sections develops this Chinese remainder idea, and a powerful numeric method for polynomial equations.",
    uses: "Calendars, and counting soldiers or supplies when you only see the leftover after grouping. The same remainder trick now sits inside cryptography and computer arithmetic.",
  },
  {
    id: "perspective",
    scene: "dome",
    chapter: "renaissance",
    label: "c. 1415–1435",
    title: "Drawing depth with rules",
    people: "Filippo Brunelleschi; Leon Battista Alberti",
    place: "Florence",
    summary:
      "Brunelleschi showed that a scene could be built so parallel lines meet at a vanishing point. Alberti wrote the method down. Depth on a flat wall became a geometric procedure, not only a painter’s instinct.",
    uses: "Architecture, stage scenery, maps, and painting. It is the ancestor of the projection inside cameras, video games, and every architectural drawing.",
  },
  {
    id: "cardano",
    scene: "dome",
    chapter: "renaissance",
    label: "1545",
    title: "The cubic, and imaginary helpers",
    people: "Scipione del Ferro, Niccolò Tartaglia, Gerolamo Cardano, Lodovico Ferrari; then Rafael Bombelli",
    place: "Northern Italy",
    formula: "x^{3}+px=q",
    summary:
      "A formula for cubic equations was discovered, kept secret, and then published in Cardano’s Ars Magna, along with Ferrari’s method for fourth-degree equations. Some honest real answers passed through square roots of negative numbers. Bombelli showed how to calculate with those pieces.",
    uses: "It broke the idea that polynomials stop being solvable at the quadratic. Complex numbers, born as a trick, later became the language of electricity, waves, and quantum physics.",
  },
  {
    id: "napier",
    scene: "observatory",
    chapter: "enlightenment",
    label: "1614",
    title: "Logarithms",
    people: "John Napier; Henry Briggs, who built common logarithms in 1617",
    place: "Scotland and England",
    formula: "\\log(xy)=\\log x+\\log y",
    summary:
      "Napier turned the multiplication of huge numbers into addition. Briggs rebuilt the tables in base 10 so people could actually use them. Years of astronomical arithmetic shrank to looking something up.",
    uses: "Navigation, Kepler’s orbits, and engineering. The slide rule in an engineer’s pocket, right up to electronic calculators, is a logarithm you can hold.",
  },
  {
    id: "descartes",
    scene: "observatory",
    chapter: "enlightenment",
    label: "1637",
    title: "A curve is an equation",
    people: "René Descartes and Pierre de Fermat, independently",
    place: "France and the Dutch Republic",
    formula: "y=x^{2}",
    summary:
      "A curve could be written as an equation, and an equation drawn as a curve. The coordinate plane — Descartes’ name is on the system — lets geometry be calculated instead of only constructed with ruler and compass.",
    uses: "Cannonball paths, lenses, maps, and any graph that turns a relationship into a picture. Calculus is later written in this language.",
  },
  {
    id: "probability",
    scene: "observatory",
    chapter: "enlightenment",
    label: "1654",
    title: "The mathematics of chance",
    people: "Blaise Pascal and Pierre de Fermat; Christiaan Huygens in 1657; earlier notes by Cardano",
    place: "France",
    formula: "\\binom{n}{k}=\\frac{n!}{k!(n-k)!}",
    summary:
      "A gambler asked how to split the stakes of a game that stopped early. Pascal and Fermat counted the equally likely ways it could have ended. Huygens wrote the first printed textbook. Later, Edmond Halley turned mortality lists into the price of an annuity.",
    uses: "Fair games first, then insurance, epidemics, experimental error, and every modern decision that has to live with uncertainty.",
  },
  {
    id: "calculus",
    scene: "observatory",
    chapter: "enlightenment",
    label: "c. 1666–1684",
    title: "Calculus",
    people: "Isaac Newton and Gottfried Wilhelm Leibniz",
    place: "England and the Continent",
    formula: "\\int_{a}^{b} f'(x)\\,dx=f(b)-f(a)",
    summary:
      "Newton developed fluxions in the 1660s to describe motion, and used them in the Principia (1687) on gravity and orbits. Leibniz published a practical symbolism first, in 1684: dy/dx and the long-S integral still used today. The quarrel over priority was bitter. The discovery was shared.",
    uses: "Orbits, tides, ballistics, and the curve of a hanging chain. Later, almost every engineering question about change: speed, growth, current, heat.",
  },
  {
    id: "euler",
    scene: "observatory",
    chapter: "enlightenment",
    label: "1707–1783",
    title: "Euler ties the knots",
    people: "Leonhard Euler",
    place: "Basel, St. Petersburg, and Berlin",
    formula: "e^{i\\pi}+1=0",
    summary:
      "Euler turned analysis into a working toolkit: the constant e, infinite series, and the identity that binds e, i, π, 1, and 0. He studied the bridges of Königsberg and proved you cannot cross each of them once without a repeat — the birth of graph theory. For polyhedra he left V − E + F.",
    uses: "Ships, optics, music, calendars, maps, and networks. The Königsberg argument is the ancestor of how we route deliveries, circuits, and the internet.",
  },
  {
    id: "gauss",
    scene: "gears",
    chapter: "industrial",
    label: "1801",
    title: "Gauss fits a noisy sky",
    people: "Carl Friedrich Gauss",
    place: "Brunswick and Göttingen",
    formula: "\\frac{1}{\\sqrt{2\\pi}}\\, e^{-x^{2}/2}",
    summary:
      "In 1801 Gauss predicted where the lost asteroid Ceres would reappear, from a few observations, using least squares. His Disquisitiones Arithmeticae reorganized number theory. He measured curved surfaces, surveyed Hanover, studied magnetism, and understood non-Euclidean geometry mostly in private.",
    uses: "Fitting a line to messy data is still the core of statistics, surveying, GPS, and a great deal of machine learning. The bell curve above is the shape of that kind of error.",
  },
  {
    id: "fourier",
    scene: "gears",
    chapter: "industrial",
    label: "1822",
    title: "Heat, heard as waves",
    people: "Joseph Fourier",
    place: "France",
    formula: "f(x)=\\sum_{n=0}^{\\infty} a_{n}\\cos(nx)",
    summary:
      "To describe heat flowing through metal, Fourier claimed that an enormous family of signals can be built by adding sine and cosine waves. The claim was controversial. It was also right often enough to change physics.",
    uses: "Heat first, then sound, radio, JPEG images, MRI, and the equalizer in a song. If something wiggles or spreads, this idea is probably nearby.",
  },
  {
    id: "noneuclidean",
    scene: "gears",
    chapter: "industrial",
    label: "1829–1854",
    title: "More than one geometry",
    people: "Nikolai Lobachevsky, János Bolyai, Carl Friedrich Gauss (unpublished), Bernhard Riemann",
    place: "Kazan, Hungary, and Göttingen",
    summary:
      "Euclid’s parallel postulate had looked like a flaw for two thousand years, something the other axioms ought to imply. Lobachevsky and Bolyai built consistent geometries where it fails. In 1854 Riemann went further: space itself can curve, locally, in whatever way a problem needs.",
    uses: "No flat map of the Earth can be perfect; that is this geometry in a pocket atlas. Much later, Einstein’s gravity is mass curving spacetime. Navigation and cosmology both live here.",
  },
  {
    id: "galois",
    scene: "gears",
    chapter: "industrial",
    label: "1830s",
    title: "Which equations have formulas",
    people: "Évariste Galois; Niels Henrik Abel",
    place: "Paris",
    summary:
      "Abel showed that the general fifth-degree equation has no formula built from radicals. Galois explained why, by attaching a group of symmetries to each equation. He died at twenty after a duel. The theory became the way mathematics studies symmetry.",
    uses: "Crystals, the moves of a puzzle cube, particle physics, and the elliptic curves that now lock digital messages. Symmetry turned out to be a calculation.",
  },
  {
    id: "boole",
    scene: "gears",
    chapter: "industrial",
    label: "1854",
    title: "Logic you can calculate",
    people: "George Boole",
    place: "Ireland and England",
    formula: "x^{2}=x",
    summary:
      "Boole wrote logic as algebra. A statement is 1 or 0. AND behaves like multiplication. For a true-or-false value, repeating a condition changes nothing, so x² = x.",
    uses: "Telephone switches, then every digital circuit and every program that branches. A pocket chip is Boolean algebra cut into silicon.",
  },
  {
    id: "riemann",
    scene: "gears",
    chapter: "industrial",
    label: "1859",
    title: "Where the zeros lie",
    people: "Bernhard Riemann",
    place: "Göttingen",
    formula: "\\zeta(s)=\\sum_{n=1}^{\\infty} n^{-s}",
    summary:
      "Riemann’s zeta function encodes the primes. He conjectured that its nontrivial zeros all stand on one vertical line in the complex plane. It is still unproved, and it is one of the Clay Millennium Prize problems. A claim of a proof is not a proof until other people can follow it.",
    uses: "If the hypothesis is true, the primes are as evenly spread as number theory hopes, and a great many other results lock into place. The search has driven both pure theory and heavy computation for more than 160 years.",
  },
  {
    id: "cantor",
    scene: "gears",
    chapter: "industrial",
    label: "1874–1891",
    title: "Infinities of different sizes",
    people: "Georg Cantor",
    place: "Halle",
    formula: "|\\mathbb{R}| > |\\mathbb{N}|",
    summary:
      "Cantor proved there are more real numbers than counting numbers. His diagonal argument builds a decimal that any proposed list has missed. Some infinite sets pair up perfectly; others cannot. Critics called it philosophy. It became the ground under modern analysis.",
    uses: "It says what can and cannot be listed. That question returns in computing, when some problems have no algorithm. It also forced mathematicians to say exactly what they meant by a set.",
  },
  {
    id: "hilbert",
    scene: "orbits",
    chapter: "modern",
    label: "1900",
    title: "Twenty-three problems",
    people: "David Hilbert",
    place: "Paris",
    summary:
      "At the International Congress of Mathematicians, Hilbert offered a map of the coming century: 23 problems, from the foundations of arithmetic to the equations of physics. Some fell quickly. Some were shown to be impossible in the form he hoped. A few are still open.",
    uses: "A shared agenda. The list shaped careers and whole fields, and it produced an honest kind of answer: the discovery of a limit.",
  },
  {
    id: "einstein",
    scene: "orbits",
    chapter: "modern",
    label: "1915",
    title: "Gravity as geometry",
    people: "Albert Einstein, with Marcel Grossmann; David Hilbert on the field equations",
    place: "Berlin and Göttingen",
    formula: "G_{\\mu\\nu}=\\frac{8\\pi G}{c^{4}} T_{\\mu\\nu}",
    summary:
      "Special relativity, in 1905, had already mixed space and time. General relativity describes gravity not as a force reaching across empty space, but as curvature. The geometry Riemann imagined became the shape of the universe. Mass tells spacetime how to curve; curvature tells mass how to move.",
    uses: "The orbit of Mercury, bent starlight, an expanding universe, and the clock correction inside every GPS satellite. Without that correction a map pin would drift.",
  },
  {
    id: "godel",
    scene: "orbits",
    chapter: "modern",
    label: "1931",
    title: "No complete rulebook",
    people: "Kurt Gödel",
    place: "Vienna",
    summary:
      "Any consistent formal system rich enough for ordinary whole-number arithmetic contains true statements it cannot prove. If it is consistent, it also cannot prove its own consistency. Hilbert’s hope for a finished, self-checking arithmetic cannot be completed.",
    uses: "A boundary rather than a gadget. It shapes what we expect from foundations and from theorem-proving software: no single rulebook answers every mathematical question.",
  },
  {
    id: "turing",
    scene: "orbits",
    chapter: "modern",
    label: "1936",
    title: "What a machine can do",
    people: "Alan Turing, alongside Alonzo Church, Emil Post, and Kurt Gödel",
    place: "Cambridge and Princeton",
    summary:
      "Turing imagined a minimal machine that reads and writes marks on a tape. What it cannot compute, he argued, no computer can compute. He used it to show there is no general procedure that settles every mathematical yes-or-no question. In the war he worked on ciphers; afterward, on whether machines could think.",
    uses: "The blueprint of the computer, and a map of the impossible. Some problems have no program that always halts with the right answer. That line still guides security and software.",
  },
  {
    id: "shannon",
    scene: "orbits",
    chapter: "modern",
    label: "1948",
    title: "Information, measured",
    people: "Claude Shannon",
    place: "Bell Labs",
    formula: "H=-\\sum_{i} p_{i}\\log p_{i}",
    summary:
      "Shannon defined information as the surprise a message removes, counted in bits. He proved limits on how far a source can be compressed, and how much noise a channel can carry and still be understood.",
    uses: "Phone calls, file formats, error-correcting codes, and streaming video. The bit is a unit of mathematics before it is a unit of electronics.",
  },
  {
    id: "nash",
    scene: "orbits",
    chapter: "modern",
    label: "1944–1950",
    title: "Games and equilibria",
    people: "John von Neumann, Oskar Morgenstern, and John Nash",
    place: "Princeton and elsewhere",
    summary:
      "Von Neumann and Morgenstern’s 1944 book made conflicts of interest into a mathematical subject. Nash, in 1950, described an equilibrium: a set of choices where no one person gains by switching strategy alone.",
    uses: "Auctions, traffic, evolution, markets, and Cold War strategy. It is a model of people who know the others are thinking. It is not a claim that people always behave that way.",
  },
  {
    id: "lorenz",
    scene: "orbits",
    chapter: "modern",
    label: "1963",
    title: "Rules without a long forecast",
    people: "Edward Lorenz",
    place: "MIT",
    summary:
      "A tiny change in the starting numbers of a weather model grew into a different forecast. Lorenz had met deterministic chaos: a system can obey exact rules and still be unpredictable in practice, because the start is never known exactly enough.",
    uses: "Weather has a horizon, past which more computing power does not save you. The same surprise shows up in populations, circuits, and a double pendulum. “The butterfly effect” is this result, loosened into speech.",
  },
  {
    id: "fft",
    scene: "orbits",
    chapter: "modern",
    label: "1965",
    title: "Fourier, made fast",
    people: "James Cooley and John Tukey; Gauss had a version and did not publish it as a method",
    place: "United States",
    summary:
      "Fourier’s decomposition was powerful and slow. Cooley and Tukey described a way to compute it in far fewer steps, fast enough for real signals on the computers of the 1960s. Gauss had used a related trick by hand on astronomical data.",
    uses: "Audio, radar, medical imaging, earthquakes, and multiplying huge numbers. It is one of the algorithms the modern world runs constantly without naming it.",
  },
  {
    id: "mandelbrot",
    scene: "orbits",
    chapter: "modern",
    label: "1975",
    title: "Roughness with a rule",
    people: "Benoît Mandelbrot; earlier pictures by Gaston Julia and Pierre Fatou",
    place: "IBM and France",
    formula: "z_{n+1}=z_{n}^{2}+c",
    summary:
      "Mandelbrot gathered coastlines, clouds, price charts, and a now-famous set under one idea: detail that keeps a family resemblance as you zoom. The Mandelbrot set catalogs which values of c keep that iteration from escaping.",
    uses: "Computer graphics, some antenna designs, and a language for natural roughness that smooth classical curves never quite had.",
  },
  {
    id: "rsa",
    scene: "orbits",
    chapter: "modern",
    label: "1976–1977",
    title: "A lock with a public key",
    people: "Whitfield Diffie, Martin Hellman, Ralph Merkle; Rivest, Shamir, and Adleman. Earlier secret work at GCHQ by James Ellis, Clifford Cocks, and Malcolm Williamson",
    place: "Stanford, MIT, and Cheltenham",
    formula: "c \\equiv m^{e} \\pmod{n}",
    summary:
      "Diffie and Hellman showed in 1976 how two strangers can agree on a secret in public. RSA, published in 1977, lets you hand out a key that locks a message only your private key opens. British intelligence had found the same ideas and kept them classified.",
    uses: "Secure websites, signatures on software updates, and private messages. The lock is mathematics, and it holds only while certain problems stay hard — which is why the primes still matter to a bank.",
  },
  {
    id: "four-color",
    scene: "orbits",
    chapter: "modern",
    label: "1976",
    title: "Four colors suffice",
    people: "Kenneth Appel and Wolfgang Haken",
    place: "United States",
    formula: "\\chi \\le 4",
    summary:
      "Any map on a plane can be colored with four colors so that regions sharing a border do not share a color. The proof reduced the question to a large pile of cases and checked them by computer. It was the first famous theorem many mathematicians had to trust partly because a machine said so.",
    uses: "A fact about maps, and a turning point in what counts as a proof. Later proofs made the computer check smaller. Countries become dots; shared borders become lines.",
  },
  {
    id: "wiles",
    scene: "orbits",
    chapter: "now",
    label: "1995",
    title: "Fermat’s last theorem",
    people: "Andrew Wiles, with Richard Taylor; the claim is Pierre de Fermat’s, from 1637",
    place: "Princeton",
    formula: "a^{n}+b^{n}=c^{n}",
    summary:
      "Fermat wrote that for powers higher than squares, this equation has no positive whole-number solutions, and that the margin was too small for his proof. It took 358 years. Wiles proved it by linking elliptic curves to modular forms, a road Fermat could not have seen. For n greater than 2, there is no such triple.",
    uses: "The theorem itself builds no bridges. The elliptic curves in the proof now help lock communications. The margin note is also a story about how one sentence can steer a field.",
  },
  {
    id: "millennium",
    scene: "orbits",
    chapter: "now",
    label: "2000",
    title: "Seven problems",
    people: "The Clay Mathematics Institute; the problems come from many mathematicians",
    place: "Paris and Cambridge, Massachusetts",
    summary:
      "Seven problems were posted, each with a prize: P versus NP, the Hodge conjecture, the Poincaré conjecture, the Riemann hypothesis, Yang–Mills and the mass gap, Navier–Stokes, and Birch and Swinnerton-Dyer. They are a portrait of what the subject still does not know. Only the Poincaré conjecture has been settled.",
    uses: "P versus NP asks whether every problem whose answer is easy to check is also easy to solve. If the surprising answer were yes, much of cryptography would need rebuilding. Almost everyone expects no. Expecting is not a proof.",
  },
  {
    id: "perelman",
    scene: "orbits",
    chapter: "now",
    label: "2002–2003",
    title: "The three-dimensional sphere",
    people: "Grigori Perelman, completing a program of Richard Hamilton; the question is Henri Poincaré’s, from 1904",
    place: "St. Petersburg",
    summary:
      "Poincaré asked whether a finite three-dimensional shape with no holes and no boundary must be a sphere. Perelman proved that it must, letting curvature smooth itself out under Ricci flow. He declined the Fields Medal and the Clay prize.",
    uses: "It classifies the possible global shapes of three-dimensional space. The method has influenced geometry well beyond the one question. A finished proof can arrive quietly, as papers posted online.",
  },
  {
    id: "langlands",
    scene: "orbits",
    chapter: "now",
    label: "2024",
    title: "Geometric Langlands",
    people: "Dennis Gaitsgory, Sam Raskin, and a large collaboration",
    place: "An international project",
    summary:
      "The Langlands program is a web of conjectures joining number theory, geometry, and symmetry. People sometimes call it a grand unified theory, which is a slogan smaller than the work. In 2024 Gaitsgory, Raskin, and their collaborators completed a proof of the geometric form of the correspondence.",
    uses: "It will not appear in a phone app this year. It changes which mathematical objects are allowed to translate into each other — the usual way this subject grows tools it later cannot do without.",
  },
  {
    id: "kakeya",
    scene: "orbits",
    chapter: "now",
    label: "2025",
    title: "A needle in every direction",
    people: "Hong Wang and Joshua Zahl",
    place: "A joint result announced in 2025",
    summary:
      "A Kakeya set holds a unit needle pointing every possible way. How small can that set be? The plane was settled long ago. In three dimensions the question stayed open until Wang and Zahl announced a proof in 2025 that such a set must be large in the sense the conjecture demanded.",
    uses: "It looks like a curiosity about spinning a needle. The techniques sit beside Fourier analysis, which feeds imaging and signal processing. A clean geometric fact often turns out to be a tool.",
  },
  {
    id: "noperthedron",
    scene: "orbits",
    chapter: "now",
    label: "2025",
    title: "A shape that will not pass through itself",
    people: "Geometers studying the Rupert property; a separate 2025 construction of a monostable tetrahedron",
    place: "Reported in 2025",
    summary:
      "Many convex shapes, even a cube, can fall through a hole cut in a copy of themselves. A 2025 paper exhibited the noperthedron — 90 vertices and 152 faces — as a convex body that cannot. The same year, mathematicians built a tetrahedron that will rest on only one of its four faces and flips off the others.",
    uses: "Packing, manufacturing, and robotics all need to know how an object can rest or slip through an opening. “Simple shapes” are not a finished subject.",
  },
  {
    id: "machines-2026",
    scene: "orbits",
    chapter: "now",
    label: "2024–2026",
    title: "Machines that draft proofs",
    people: "Mathematicians and AI research groups; the checking is still a human job",
    place: "Worldwide",
    summary:
      "Proof assistants such as Lean let a computer check every step of an argument. In 2024, DeepMind’s AlphaProof and AlphaGeometry 2 reached silver-medal level at the International Mathematical Olympiad. Through 2026, labs released machine-written manuscripts claiming solutions or counterexamples to famous problems, including announcements that touch the Riemann hypothesis. As of December 2026 the dramatic claims were still being read, repaired, and in some cases doubted.",
    uses: "Auditing very long proofs, hunting counterexamples, and speeding routine steps. A file that compiles is not yet a consensus. Mathematics still moves when other people can follow the reasoning.",
  },
];

export function chapterById(id: ChapterId): Chapter {
  const chapter = chapters.find((item) => item.id === id);
  if (!chapter) throw new Error(`Unknown chapter ${id}`);
  return chapter;
}

export function teaserOf(summary: string): string {
  const breakAt = summary.indexOf(". ");
  if (breakAt === -1) return summary;
  return summary.slice(0, breakAt + 1);
}

export type ChapterSpan = {
  chapter: Chapter;
  start: number;
  end: number;
};

export function chapterSpans(): ChapterSpan[] {
  const spans: ChapterSpan[] = [];
  milestones.forEach((milestone, index) => {
    const last = spans[spans.length - 1];
    if (!last || last.chapter.id !== milestone.chapter) {
      spans.push({ chapter: chapterById(milestone.chapter), start: index, end: index });
    } else {
      last.end = index;
    }
  });
  return spans;
}
