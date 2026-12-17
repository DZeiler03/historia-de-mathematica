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
  | "egypt"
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
  { id: "prehistory", name: "Tiefe Vorgeschichte", span: "Vor der Schrift" },
  { id: "rivers", name: "Mesopotamien", span: "Zikkurat & Keilschrift" },
  { id: "egypt", name: "Altes Ägypten", span: "Nil, Pyramiden & Sphinx" },
  { id: "greece", name: "Griechenland & Alexandria", span: "Das Zeitalter des Beweises" },
  { id: "patterns", name: "Asien, Islam & Mittelalter", span: "Stellenwert & Algebra" },
  { id: "renaissance", name: "Renaissance", span: "Sehen und lösen" },
  { id: "enlightenment", name: "Wissenschaftliche Revolution", span: "Wandel und Zufall" },
  { id: "industrial", name: "Das lange 19. Jahrhundert", span: "Neue Geometrien" },
  { id: "modern", name: "Zwanzigstes Jahrhundert", span: "Grenzen und Maschinen" },
  { id: "now", name: "Seit 1995", span: "Beweise im Offenen" },
];

export const sceneLabel: Record<SceneId, string> = {
  cave: "Höhlenlicht",
  ziggurat: "Mesopotamien",
  nile: "Altes Ägypten",
  columns: "Das Mittelmeer",
  pattern: "Handschriftenzeit",
  dome: "Florenz",
  observatory: "Sternwarten",
  gears: "Weiche Maschinen",
  orbits: "Der heutige Himmel",
};

export const milestones: Milestone[] = [

  {
    id: "lebombo",
    scene: "cave",
    chapter: "prehistory",
    label: "ca. 43.000–35.000 v. Chr.",
    title: "Der Lebombo-Knochen",
    people: "Unbekannte Menschen im südlichen Afrika",
    place: "Lebombo-Berge",
    summary:
      "Ein Pavianknochen mit 29 Kerben gehört zu den ältesten Dingen, die wie eine Strichliste aussehen. 29 ist ungefähr ein Mondmonat. Niemand kann beweisen, was gezählt wurde.",
    uses: "Wenn er den Mond verfolgte, half er, dunkle Nächte und den Wechsel der Jahreszeiten zu erwarten. Selbst wenn er nur Tage oder Beute zählte: Menge, die nicht mehr nur im Kopf bleibt. Der Anfang einer Aufzeichnung.",
  },
  {
    id: "ishango",
    scene: "cave",
    chapter: "prehistory",
    label: "vor etwa 20.000 Jahren",
    title: "Der Ishango-Knochen",
    people: "Unbekannte Menschen am Semliki",
    place: "Ishango, am Eduardsee",
    summary:
      "Die Kerben stehen in Gruppen. Manche Forschende sehen Verdoppeln oder eine Mondzählung. Kühnere Behauptungen über Primzahlen sind nicht geklärt. Gruppiertes Zählen, weit älter als Städte, ist die sichere Tatsache.",
    uses: "Ein Lager konnte Menschen, Tiere oder Tage festhalten, ohne sich auf das Gedächtnis einer Person zu verlassen. Gruppieren ist schon eine Art Rechnen: Aus einem Haufen wird etwas, das man vergleichen kann.",
  },
  {
    id: "tokens",
    scene: "ziggurat",
    chapter: "rivers",
    label: "ca. 8000–3500 v. Chr.",
    title: "Tonmarken werden zu Zahlen",
    people: "Tempelverwalter Mesopotamiens; die Markentheorie verbindet man besonders mit Denise Schmandt-Besserat",
    place: "Mesopotamien",
    summary:
      "Kleine Tonformen standen für Schafe, Getreidekrüge oder Öl. In eine Tonkugel eingeschlossen waren sie eine Quittung, die man nicht still ändern konnte. Die Formen in die Oberfläche zu drücken, ersetzte nach und nach die Dinge selbst.",
    uses: "Tempel und Händler mussten wissen, was geschuldet, gelagert und bezahlt war. Eine Marke ist ein Vertrag, den man in der Hand hält. Aus dieser Buchhaltung wachsen Schrift und die ersten Zahlzeichen.",
  },
  {
    id: "sexagesimal",
    scene: "ziggurat",
    chapter: "rivers",
    label: "ca. 2000 v. Chr.",
    title: "Zählen in Sechzigern",
    people: "Babylonische Schreiber",
    place: "Südmesopotamien",
    formula: "60 = 2^{2}\\cdot 3\\cdot 5",
    summary:
      "Die babylonische Mathematik nutzte ein Stellenwertsystem zur Basis 60, geschrieben mit nur zwei Keilformen. 60 lässt sich sauber durch 2, 3, 4, 5 und 6 teilen. Stundenstücke, Grade und Rationen blieben deshalb ordentlich.",
    uses: "Schreiber sagten den Himmel voraus, teilten den Tag, vermaßen Felder und teilten Waren. Sechzig Minuten und 360 Grad sind noch da, weil das System zu nützlich war, um zu sterben.",
  },
  {
    id: "plimpton",
    scene: "ziggurat",
    chapter: "rivers",
    label: "ca. 1800 v. Chr.",
    title: "Plimpton 322",
    people: "Altbabylonische Schreiber",
    place: "Wahrscheinlich Larsa",
    formula: "a^{2}+b^{2}=c^{2}",
    summary:
      "Eine Tontafel listet Zahlentripel, die zur Regel passen, die später nach Pythagoras benannt wurde. Das ist kein griechischer Beweis. Die meisten Fachleute lesen sie als Arbeitstabelle genauer rechtwinkliger Dreiecke, Jahrhunderte vor der berühmten griechischen Schule.",
    uses: "Vermutlich ein Lehrtext für Schreiber, und vielleicht eine Hilfe, Felder, Mauern und Rampen so zu legen, dass sie sich im rechten Winkel treffen.",
  },
  {
    id: "moscow",
    scene: "nile",
    chapter: "egypt",
    label: "ca. 1850 v. Chr.",
    title: "Die abgeschnittene Pyramide",
    people: "Ein unbekannter ägyptischer Schreiber",
    place: "Ägypten",
    formula: "V=\\frac{h}{3}\\left(a^{2}+ab+b^{2}\\right)",
    summary:
      "Der Moskauer Papyrus gibt das Volumen einer Pyramide an, deren Spitze flach abgeschnitten ist. Das ist die Form einer Steinlage, einer Rampe oder eines Getreidehaufens. Die Formel ist dieselbe, die man heute für einen Pyramidenstumpf lernt.",
    uses: "Ägypten bewegte gewaltige Mengen Stein und Getreide. Das Volumen zu kennen hieß, die Arbeit, die Rationen und die Frage zu kennen, ob ein Speicher die Jahreszeit übersteht.",
  },
  {
    id: "rhind",
    scene: "nile",
    chapter: "egypt",
    label: "ca. 1650 v. Chr.",
    title: "Der Papyrus Rhind",
    people: "Der Schreiber Ahmes, der einen älteren Text abschreibt",
    place: "Ägypten",
    formula: "A=\\left(\\frac{8}{9}d\\right)^{2}",
    summary:
      "Ahmes schrieb, er kopiere eine Schriftrolle, die schon zu seiner Zeit alt war. Es ist ein Handbuch der Stammbrüche, Flächen und praktischen Aufgaben. Die Regel für die Kreisfläche ist eine still gute Näherung von π, versteckt im Bruch 8/9.",
    uses: "Nach der Nilflut waren die Feldgrenzen weg, und Vermesser bauten sie neu. Dieselbe Rechnung teilte Getreide, berechnete die Neigung von Steinbau (den Seked) und hielt Tempelkonten ehrlich.",
  },
  {
    id: "right-triangle",
    scene: "columns",
    chapter: "greece",
    label: "ca. 1800–500 v. Chr.",
    title: "Die Regel vom rechten Winkel",
    people: "Babylonische Schreiber; Baudhayana in Indien; die pythagoreische Schule; die Zhoubi-Tradition in China",
    place: "Mesopotamien, Indien, Griechenland und China",
    formula: "a^{2}+b^{2}=c^{2}",
    summary:
      "Dieselbe Beziehung taucht in mehreren Kulturen auf. Babylon hatte Zahlentripel. Die Sulbasutras in Indien nutzten die Regel, um Kultaltäre mit genauen rechten Winkeln zu bauen. Die Pythagoreer in Griechenland gehören zur Beweis-Tradition, ob Pythagoras sie nun aufschrieb oder nicht. Ein chinesischer Klassiker bespricht sie ebenfalls.",
    uses: "Seilspanner zogen ein 3-4-5-Dreieck, um die Ecke eines Feldes, eines Tempels oder einer Pyramide rechtwinklig zu machen. Bauleute prüfen eine Ecke noch heute so.",
  },
  {
    id: "euclid",
    scene: "columns",
    chapter: "greece",
    label: "ca. 300 v. Chr.",
    title: "Euklids Elemente",
    people: "Euklid",
    place: "Alexandria",
    formula: "\\gcd(a,b)=\\gcd(b, a \\bmod b)",
    summary:
      "Dreizehn Bücher beginnen mit wenigen Annahmen und bauen Geometrie und Zahlentheorie durch Beweise auf. Darunter: ein Verfahren für den größten gemeinsamen Teiler und ein Beweis, dass die Primzahlen nie ausgehen.",
    uses: "Zweitausend Jahre lang war das das Vorbild sorgfältigen Denkens, gelehrt an Vermesser, Architekten, Astronomen und Schüler. Das Parallelenpostulat darin öffnete später die Tür zu ganz neuen Geometrien.",
  },
  {
    id: "archimedes",
    scene: "columns",
    chapter: "greece",
    label: "ca. 250 v. Chr.",
    title: "Archimedes fängt einen Kreis",
    people: "Archimedes von Syrakus",
    place: "Syrakus und Alexandria",
    formula: "\\frac{223}{71} < \\pi < \\frac{22}{7}",
    summary:
      "Indem er einen Kreis zwischen Vielecke klemmte, fing Archimedes π zwischen zwei Brüchen. Er fand auch die Fläche unter einer Parabel, Volumen und Oberfläche einer Kugel und die Gesetze von Hebel und schwimmenden Körpern.",
    uses: "Hebel und Flaschenzüge bewegten Schiffe und Belagerungsmaschinen. Das Auftriebsprinzip ist die Heureka-Geschichte: War die Krone des Königs reines Gold? Seine Grenzen für π reichten der Technik sehr lange.",
  },
  {
    id: "eratosthenes",
    scene: "columns",
    chapter: "greece",
    label: "ca. 240 v. Chr.",
    title: "Die Größe der Erde",
    people: "Eratosthenes von Kyrene",
    place: "Alexandria",
    summary:
      "Am Mittag der Sonnenwende stand die Sonne in Syene senkrecht und warf in Alexandria einen Schatten. Aus diesem Winkel und dem Abstand der Städte schätzte Eratosthenes den Erdumfang — und kam erstaunlich nah heran. Er hinterließ auch das Sieb, das Primzahlen auflistet.",
    uses: "Ein Planet mit gemessener Größe ist ein Ort, den man kartieren kann. Geografen, Kalendermacher und viel später Seefahrer erbten die Idee, dass die Welt eine Zahl ist und nicht nur eine Geschichte.",
  },
  {
    id: "apollonius",
    scene: "columns",
    chapter: "greece",
    label: "ca. 200 v. Chr.",
    title: "Schnitte durch einen Kegel",
    people: "Apollonios von Perge",
    place: "Perge und Alexandria",
    formula: "\\frac{x^{2}}{a^{2}}+\\frac{y^{2}}{b^{2}}=1",
    summary:
      "Apollonios benannte Ellipse, Parabel und Hyperbel als Schnitte eines Kegels und trieb ihre Geometrie weit über das hinaus, was die Astronomie seiner Zeit brauchte. Die Ellipsengleichung oben ist das spätere algebraische Porträt einer seiner Kurven.",
    uses: "Die Kurven warteten. Sie wurden Planetenbahnen, Teleskopspiegel, Brückenbögen, Flüstergalerien und die Wege geworfener Steine.",
  },
  {
    id: "ptolemy",
    scene: "columns",
    chapter: "greece",
    label: "ca. 150 v. Chr. – 150 n. Chr.",
    title: "Sehnen des Himmels",
    people: "Hipparchos von Nikaia; Claudius Ptolemäus",
    place: "Rhodos und Alexandria",
    summary:
      "Hipparchos baute frühe trigonometrische Tafeln aus Sehnen eines Kreises. Der Almagest des Ptolemäus machte daraus eine Maschine, die Planeten vorhersagt. Die Erde sitzt in der Mitte seines Modells — darin falsch, zum Rechnen außerordentlich nützlich.",
    uses: "Kalender, Navigation, Finsternisse und die Astrologie der Zeit liefen über diese Tafeln. Sinus und Kosinus sind ihre Nachkommen.",
  },
  {
    id: "nine-chapters",
    scene: "pattern",
    chapter: "patterns",
    label: "ca. 100 v. Chr. – 263 n. Chr.",
    title: "Die neun Kapitel",
    people: "Anonyme Gelehrte der Han-Zeit; Liu Hui, dessen Kommentar auf 263 n. Chr. datiert wird",
    place: "China",
    summary:
      "Die Neun Kapitel der Rechenkunst sind eine praktische Enzyklopädie: Brüche, Verhältnisse, Flächen, rechtwinklige Dreiecke und lineare Gleichungssysteme, gelöst auf einem Rechenbrett in einer Art, die der Gauß-Elimination nahekommt. Liu Hui lieferte später Erklärungen und einen schärferen Wert für π.",
    uses: "Steuern, fairer Tausch von Getreide, Kanäle und Bauwesen. Die Rechenstäbchen waren eine Tabelle aus Holz.",
  },
  {
    id: "aryabhata",
    scene: "pattern",
    chapter: "patterns",
    label: "499 n. Chr.",
    title: "Stellenwert und eine drehende Erde",
    people: "Aryabhata",
    place: "Indien",
    formula: "\\pi \\approx 3.1416",
    summary:
      "Die Aryabhatiya handhabt riesige Zahlen im Stellenwertsystem und nennt einen Wert von π, der auf vier Stellen gut ist. Sie behandelt die Erde auch als drehend und Finsternisse als Schatten, nicht als ein Wesen, das die Sonne verschluckt.",
    uses: "Astronomische Tafeln setzten den Kalender und die Zeit der Rituale. Die Zahlgewohnheiten dieser Tradition sind die, die der Rest der Welt schließlich übernahm.",
  },
  {
    id: "brahmagupta",
    scene: "pattern",
    chapter: "patterns",
    label: "628 n. Chr.",
    title: "Die Null wird eine Zahl",
    people: "Brahmagupta",
    place: "Rajasthan, Indien",
    formula: "a+0=a,\\quad a\\times 0=0",
    summary:
      "Ein Punkt oder eine leere Stelle war schon als Platzhalter benutzt worden. Brahmagupta schrieb Regeln für das Rechnen mit null und mit negativen Zahlen — Schulden gegen Vermögen. Die Division durch null klärte er nicht ganz. Die gewöhnliche Arithmetik verweigert sie noch immer.",
    uses: "Kontobücher, astronomische Zahlen, riesig und winzig, und jede Summe, in der „nichts“ aufgeschrieben werden muss und sich trotzdem anständig verhalten soll. Ohne Null bricht der Stellenwert zusammen.",
  },
  {
    id: "khwarizmi",
    scene: "pattern",
    chapter: "patterns",
    label: "um 820",
    title: "Algebra",
    people: "Muhammad ibn Musa al-Chwarizmi",
    place: "Bagdad, Haus der Weisheit",
    formula: "x^{2}+10x=39",
    summary:
      "Sein Buch über al-dschabr, die „Wiederherstellung“, zeigt, wie man Glieder über eine Gleichung schiebt und das Quadrat ergänzt. Ein anderes Werk verbreitete die indischen Dezimalziffern in der islamischen Welt. Sein Name gibt uns das Wort Algorithmus.",
    uses: "Erbteile nach Rechtsregeln, das Teilen von Land und der Handel. Die neuen Ziffern und die Methoden, die mit ihnen reisten, ersetzten in weiten Teilen Eurasiens langsam die römischen Zahlen.",
  },
  {
    id: "khayyam",
    scene: "pattern",
    chapter: "patterns",
    label: "um 1070",
    title: "Kubische Gleichungen, gezeichnet statt gelöst",
    people: "Omar Chayyam",
    place: "Persien",
    summary:
      "Chayyam ordnete kubische Gleichungen und löste sie, indem er Kegelschnitte sich schneiden ließ — Geometrie tat die Arbeit, die algebraische Formeln Jahrhunderte später tun würden. Er half auch, einen Sonnenkalender von bemerkenswerter Genauigkeit zu bauen.",
    uses: "Ein Kalender ist Landwirtschaft und Verwaltung: wann man besteuert, wann man sät, wann ein Jahr beginnt. Die Arbeit an kubischen Gleichungen weitete die Gleichungslehre über den quadratischen Werkzeugkasten hinaus.",
  },
  {
    id: "fibonacci",
    scene: "pattern",
    chapter: "patterns",
    label: "1202",
    title: "Ziffern für Kaufleute",
    people: "Leonardo von Pisa (Fibonacci). Die Folge ist älter: Pingala, Virahanka und Hemachandra in Indien",
    place: "Pisa, nach dem Studium in Nordafrika",
    formula: "F_{n}=F_{n-1}+F_{n-2}",
    summary:
      "Der Liber Abaci lehrte europäische Kaufleute die hindu-arabischen Ziffern. Eine Aufgabe über sich vermehrende Kaninchen machte in Europa eine Folge berühmt, mit der indische Dichter schon jahrhundertelang Rhythmen gezählt hatten.",
    uses: "Geldwechsel, Zinsen und Ladung. Die Ziffern machten kaufmännisches Rechnen praktisch. Viel später tauchte die Folge in Wachstum, Suche und Spiralformen auf.",
  },
  {
    id: "qin",
    scene: "pattern",
    chapter: "patterns",
    label: "1247",
    title: "Reste und versteckte Zahlen",
    people: "Qin Jiushao; die Kernregel der Reste ist älter, im Sunzi Suanjing",
    place: "China der Song-Zeit",
    formula: "x \\equiv a \\pmod{m}",
    summary:
      "Wenn man weiß, was übrig bleibt, sobald eine Zahl in mehrere verschiedene Gruppengrößen geteilt wird, kann man die Zahl oft zurückgewinnen. Qins Mathematische Abhandlung in neun Abschnitten entwickelt diese chinesische Restidee und ein starkes numerisches Verfahren für Polynome.",
    uses: "Kalender, und das Zählen von Soldaten oder Vorräten, wenn man nur den Rest nach dem Gruppieren sieht. Derselbe Resttrick sitzt heute in der Kryptografie und in der Computerarithmetik.",
  },
  {
    id: "perspective",
    scene: "dome",
    chapter: "renaissance",
    label: "ca. 1415–1435",
    title: "Tiefe nach Regeln zeichnen",
    people: "Filippo Brunelleschi; Leon Battista Alberti",
    place: "Florenz",
    summary:
      "Brunelleschi zeigte, dass man eine Szene so bauen kann, dass parallele Linien in einem Fluchtpunkt zusammenlaufen. Alberti schrieb das Verfahren auf. Tiefe auf einer flachen Wand wurde ein geometrisches Verfahren, nicht nur der Instinkt eines Malers.",
    uses: "Architektur, Bühnenbild, Karten und Malerei. Es ist der Vorfahr der Projektion in Kameras, Videospielen und jeder Bauzeichnung.",
  },
  {
    id: "cardano",
    scene: "dome",
    chapter: "renaissance",
    label: "1545",
    title: "Die kubische Gleichung und imaginäre Helfer",
    people: "Scipione del Ferro, Niccolò Tartaglia, Gerolamo Cardano, Lodovico Ferrari; danach Rafael Bombelli",
    place: "Norditalien",
    formula: "x^{3}+px=q",
    summary:
      "Eine Formel für kubische Gleichungen wurde entdeckt, geheim gehalten und dann in Cardanos Ars Magna veröffentlicht, zusammen mit Ferraris Verfahren für Gleichungen vierten Grades. Manche ehrlichen reellen Antworten führten durch Wurzeln aus negativen Zahlen. Bombelli zeigte, wie man mit diesen Stücken rechnet.",
    uses: "Es zerbrach die Idee, dass Polynome beim Quadratischen aufhören, lösbar zu sein. Komplexe Zahlen, geboren als Trick, wurden später die Sprache von Elektrizität, Wellen und Quantenphysik.",
  },
  {
    id: "napier",
    scene: "observatory",
    chapter: "enlightenment",
    label: "1614",
    title: "Logarithmen",
    people: "John Napier; Henry Briggs, der 1617 die gewöhnlichen Logarithmen baute",
    place: "Schottland und England",
    formula: "\\log(xy)=\\log x+\\log y",
    summary:
      "Napier verwandelte das Multiplizieren riesiger Zahlen in Addition. Briggs baute die Tafeln zur Basis 10 um, damit Menschen sie wirklich benutzen konnten. Jahre astronomischen Rechnens schrumpften auf ein Nachschlagen.",
    uses: "Navigation, Keplers Bahnen und die Technik. Der Rechenschieber in der Tasche einer Ingenieurin, bis zu den Taschenrechnern, ist ein Logarithmus, den man halten kann.",
  },
  {
    id: "descartes",
    scene: "observatory",
    chapter: "enlightenment",
    label: "1637",
    title: "Eine Kurve ist eine Gleichung",
    people: "René Descartes und Pierre de Fermat, unabhängig voneinander",
    place: "Frankreich und die Niederlande",
    formula: "y=x^{2}",
    summary:
      "Eine Kurve ließ sich als Gleichung schreiben, und eine Gleichung als Kurve zeichnen. Die Koordinatenebene — Descartes' Name steht auf dem System — lässt Geometrie rechnen, statt sie nur mit Zirkel und Lineal zu konstruieren.",
    uses: "Bahnen von Kanonenkugeln, Linsen, Karten und jedes Diagramm, das eine Beziehung zum Bild macht. Die Analysis wird später in dieser Sprache geschrieben.",
  },
  {
    id: "probability",
    scene: "observatory",
    chapter: "enlightenment",
    label: "1654",
    title: "Die Mathematik des Zufalls",
    people: "Blaise Pascal und Pierre de Fermat; Christiaan Huygens 1657; frühere Notizen von Cardano",
    place: "Frankreich",
    formula: "\\binom{n}{k}=\\frac{n!}{k!(n-k)!}",
    summary:
      "Ein Spieler fragte, wie man den Einsatz eines Spiels teilt, das früh abgebrochen wurde. Pascal und Fermat zählten die gleich wahrscheinlichen Wege, wie es hätte enden können. Huygens schrieb das erste gedruckte Lehrbuch. Später machte Edmond Halley aus Sterbelisten den Preis einer Rente.",
    uses: "Zuerst faire Spiele, dann Versicherung, Seuchen, Messfehler und jede moderne Entscheidung, die mit Unsicherheit leben muss.",
  },
  {
    id: "calculus",
    scene: "observatory",
    chapter: "enlightenment",
    label: "ca. 1666–1684",
    title: "Die Analysis",
    people: "Isaac Newton und Gottfried Wilhelm Leibniz",
    place: "England und der Kontinent",
    formula: "\\int_{a}^{b} f'(x)\\,dx=f(b)-f(a)",
    summary:
      "Newton entwickelte in den 1660er Jahren die Fluxionen, um Bewegung zu beschreiben, und nutzte sie in den Principia (1687) für Schwere und Bahnen. Leibniz veröffentlichte zuerst eine praktische Zeichensprache, 1684: dy/dx und das lange S des Integrals, das man noch heute benutzt. Der Streit um die Priorität war bitter. Die Entdeckung war geteilt.",
    uses: "Bahnen, Gezeiten, Ballistik und die Kurve einer hängenden Kette. Später fast jede technische Frage nach Veränderung: Geschwindigkeit, Wachstum, Strom, Wärme.",
  },
  {
    id: "euler",
    scene: "observatory",
    chapter: "enlightenment",
    label: "1707–1783",
    title: "Euler knüpft die Knoten",
    people: "Leonhard Euler",
    place: "Basel, Sankt Petersburg und Berlin",
    formula: "e^{i\\pi}+1=0",
    summary:
      "Euler machte aus der Analysis einen Werkzeugkasten: die Konstante e, unendliche Reihen und die Identität, die e, i, π, 1 und 0 verbindet. Er untersuchte die Brücken von Königsberg und bewies, dass man nicht jede genau einmal überqueren kann, ohne eine zu wiederholen — die Geburt der Graphentheorie. Für Polyeder hinterließ er V − E + F.",
    uses: "Schiffe, Optik, Musik, Kalender, Karten und Netze. Das Königsberger Argument ist der Vorfahr davon, wie wir Lieferungen, Schaltungen und das Internet führen.",
  },
  {
    id: "gauss",
    scene: "gears",
    chapter: "industrial",
    label: "1801",
    title: "Gauß passt einen unruhigen Himmel",
    people: "Carl Friedrich Gauß",
    place: "Braunschweig und Göttingen",
    formula: "\\frac{1}{\\sqrt{2\\pi}}\\, e^{-x^{2}/2}",
    summary:
      "1801 sagte Gauß voraus, wo der verlorene Asteroid Ceres wieder auftauchen würde, aus wenigen Beobachtungen und mit der Methode der kleinsten Quadrate. Seine Disquisitiones Arithmeticae ordneten die Zahlentheorie neu. Er maß gekrümmte Flächen, vermaß Hannover, studierte den Magnetismus und verstand die nichteuklidische Geometrie meist für sich.",
    uses: "Eine Linie an unordentliche Daten anzupassen ist noch immer der Kern von Statistik, Vermessung, GPS und einem großen Teil des maschinellen Lernens. Die Glockenkurve oben ist die Form dieser Art von Fehler.",
  },
  {
    id: "fourier",
    scene: "gears",
    chapter: "industrial",
    label: "1822",
    title: "Wärme, gehört als Wellen",
    people: "Joseph Fourier",
    place: "Frankreich",
    formula: "f(x)=\\sum_{n=0}^{\\infty} a_{n}\\cos(nx)",
    summary:
      "Um Wärme zu beschreiben, die durch Metall fließt, behauptete Fourier, eine riesige Familie von Signalen lasse sich aus Sinus- und Kosinuswellen zusammensetzen. Die Behauptung war umstritten. Sie war auch oft genug richtig, um die Physik zu verändern.",
    uses: "Zuerst Wärme, dann Schall, Radio, JPEG-Bilder, MRT und der Equalizer in einem Lied. Wenn etwas wackelt oder sich ausbreitet, ist diese Idee meist in der Nähe.",
  },
  {
    id: "noneuclidean",
    scene: "gears",
    chapter: "industrial",
    label: "1829–1854",
    title: "Mehr als eine Geometrie",
    people: "Nikolai Lobatschewski, János Bolyai, Carl Friedrich Gauß (unveröffentlicht), Bernhard Riemann",
    place: "Kasan, Ungarn und Göttingen",
    summary:
      "Euklids Parallelenpostulat hatte zweitausend Jahre wie ein Fehler ausgesehen, den die anderen Axiome eigentlich liefern sollten. Lobatschewski und Bolyai bauten widerspruchsfreie Geometrien, in denen es scheitert. 1854 ging Riemann weiter: Der Raum selbst kann sich krümmen, lokal, so wie es ein Problem braucht.",
    uses: "Keine flache Karte der Erde kann vollkommen sein; das ist diese Geometrie in einem Taschenatlas. Viel später ist Einsteins Schwere Masse, die die Raumzeit krümmt. Navigation und Kosmologie leben beide hier.",
  },
  {
    id: "galois",
    scene: "gears",
    chapter: "industrial",
    label: "1830er Jahre",
    title: "Welche Gleichungen eine Formel haben",
    people: "Évariste Galois; Niels Henrik Abel",
    place: "Paris",
    summary:
      "Abel zeigte, dass die allgemeine Gleichung fünften Grades keine Formel aus Wurzeln hat. Galois erklärte warum, indem er jeder Gleichung eine Gruppe von Symmetrien anhängte. Er starb mit zwanzig nach einem Duell. Die Theorie wurde der Weg, auf dem die Mathematik Symmetrie untersucht.",
    uses: "Kristalle, die Züge eines Zauberwürfels, Teilchenphysik und die elliptischen Kurven, die heute digitale Nachrichten verschließen. Symmetrie stellte sich als Rechnung heraus.",
  },
  {
    id: "boole",
    scene: "gears",
    chapter: "industrial",
    label: "1854",
    title: "Logik, die man rechnen kann",
    people: "George Boole",
    place: "Irland und England",
    formula: "x^{2}=x",
    summary:
      "Boole schrieb Logik als Algebra. Eine Aussage ist 1 oder 0. UND verhält sich wie Multiplikation. Bei einem Wahr-oder-falsch-Wert ändert das Wiederholen einer Bedingung nichts, also ist x² = x.",
    uses: "Telefonschalter, dann jeder digitale Schaltkreis und jedes Programm, das sich verzweigt. Ein Chip in der Tasche ist Boolesche Algebra, in Silizium geschnitten.",
  },
  {
    id: "riemann",
    scene: "gears",
    chapter: "industrial",
    label: "1859",
    title: "Wo die Nullstellen liegen",
    people: "Bernhard Riemann",
    place: "Göttingen",
    formula: "\\zeta(s)=\\sum_{n=1}^{\\infty} n^{-s}",
    summary:
      "Riemanns Zetafunktion verschlüsselt die Primzahlen. Er vermutete, dass ihre nichttrivialen Nullstellen alle auf einer senkrechten Linie in der komplexen Ebene stehen. Das ist noch unbewiesen und eines der Millenniumsprobleme des Clay-Instituts. Die Behauptung eines Beweises ist kein Beweis, solange andere ihm nicht folgen können.",
    uses: "Wenn die Vermutung wahr ist, sind die Primzahlen so gleichmäßig verteilt, wie die Zahlentheorie hofft, und sehr viele andere Ergebnisse rasten ein. Die Suche treibt seit mehr als 160 Jahren reine Theorie und schwere Rechnung an.",
  },
  {
    id: "cantor",
    scene: "gears",
    chapter: "industrial",
    label: "1874–1891",
    title: "Unendlichkeiten verschiedener Größe",
    people: "Georg Cantor",
    place: "Halle",
    formula: "|\\mathbb{R}| > |\\mathbb{N}|",
    summary:
      "Cantor bewies, dass es mehr reelle Zahlen gibt als Zählzahlen. Sein Diagonalargument baut eine Dezimalzahl, die jede vorgeschlagene Liste verfehlt hat. Manche unendlichen Mengen lassen sich vollkommen paaren, andere nicht. Kritiker nannten es Philosophie. Es wurde der Boden unter der modernen Analysis.",
    uses: "Es sagt, was sich auflisten lässt und was nicht. Diese Frage kehrt in der Informatik wieder, wenn manche Probleme keinen Algorithmus haben. Sie zwang Mathematiker auch, genau zu sagen, was sie mit einer Menge meinten.",
  },
  {
    id: "hilbert",
    scene: "orbits",
    chapter: "modern",
    label: "1900",
    title: "Dreiundzwanzig Probleme",
    people: "David Hilbert",
    place: "Paris",
    summary:
      "Auf dem Internationalen Mathematikerkongress bot Hilbert eine Karte des kommenden Jahrhunderts: 23 Probleme, von den Grundlagen der Arithmetik bis zu den Gleichungen der Physik. Manche fielen schnell. Manche erwiesen sich in der Form, die er hoffte, als unmöglich. Ein paar sind noch offen.",
    uses: "Eine gemeinsame Tagesordnung. Die Liste formte Karrieren und ganze Gebiete und brachte eine ehrliche Art von Antwort hervor: die Entdeckung einer Grenze.",
  },
  {
    id: "einstein",
    scene: "orbits",
    chapter: "modern",
    label: "1915",
    title: "Schwere als Geometrie",
    people: "Albert Einstein, mit Marcel Grossmann; David Hilbert zu den Feldgleichungen",
    place: "Berlin und Göttingen",
    formula: "G_{\\mu\\nu}=\\frac{8\\pi G}{c^{4}} T_{\\mu\\nu}",
    summary:
      "Die spezielle Relativität hatte 1905 schon Raum und Zeit vermischt. Die allgemeine Relativität beschreibt Schwere nicht als eine Kraft durch den leeren Raum, sondern als Krümmung. Die Geometrie, die Riemann sich vorstellte, wurde die Form des Universums. Masse sagt der Raumzeit, wie sie sich krümmt; Krümmung sagt der Masse, wie sie sich bewegt.",
    uses: "Die Bahn des Merkur, gebeugtes Sternenlicht, ein sich ausdehnendes Universum und die Uhrkorrektur in jedem GPS-Satelliten. Ohne diese Korrektur würde eine Kartenmarkierung davondriften.",
  },
  {
    id: "godel",
    scene: "orbits",
    chapter: "modern",
    label: "1931",
    title: "Kein vollständiges Regelbuch",
    people: "Kurt Gödel",
    place: "Wien",
    summary:
      "Jedes widerspruchsfreie formale System, das reich genug für die gewöhnliche Arithmetik der ganzen Zahlen ist, enthält wahre Sätze, die es nicht beweisen kann. Wenn es widerspruchsfrei ist, kann es auch seine eigene Widerspruchsfreiheit nicht beweisen. Hilberts Hoffnung auf eine fertige, sich selbst prüfende Arithmetik lässt sich nicht erfüllen.",
    uses: "Eine Grenze, kein Gerät. Sie formt, was wir von Grundlagen und von Beweisprogrammen erwarten: Kein einzelnes Regelbuch beantwortet jede mathematische Frage.",
  },
  {
    id: "turing",
    scene: "orbits",
    chapter: "modern",
    label: "1936",
    title: "Was eine Maschine kann",
    people: "Alan Turing, neben Alonzo Church, Emil Post und Kurt Gödel",
    place: "Cambridge und Princeton",
    summary:
      "Turing stellte sich eine minimale Maschine vor, die Marken auf einem Band liest und schreibt. Was sie nicht berechnen kann, argumentierte er, kann kein Computer berechnen. Damit zeigte er, dass es kein allgemeines Verfahren gibt, das jede mathematische Ja-oder-nein-Frage entscheidet. Im Krieg arbeitete er an Chiffren, danach daran, ob Maschinen denken können.",
    uses: "Der Bauplan des Computers und eine Karte des Unmöglichen. Manche Probleme haben kein Programm, das immer mit der richtigen Antwort anhält. Diese Linie führt noch immer Sicherheit und Software.",
  },
  {
    id: "shannon",
    scene: "orbits",
    chapter: "modern",
    label: "1948",
    title: "Information, gemessen",
    people: "Claude Shannon",
    place: "Bell Labs",
    formula: "H=-\\sum_{i} p_{i}\\log p_{i}",
    summary:
      "Shannon definierte Information als die Überraschung, die eine Nachricht wegnimmt, gezählt in Bits. Er bewies Grenzen, wie weit sich eine Quelle verdichten lässt und wie viel Rauschen ein Kanal tragen kann und trotzdem verstanden wird.",
    uses: "Telefongespräche, Dateiformate, fehlerkorrigierende Codes und Streaming-Video. Das Bit ist eine Einheit der Mathematik, bevor es eine Einheit der Elektronik ist.",
  },
  {
    id: "nash",
    scene: "orbits",
    chapter: "modern",
    label: "1944–1950",
    title: "Spiele und Gleichgewichte",
    people: "John von Neumann, Oskar Morgenstern und John Nash",
    place: "Princeton und anderswo",
    summary:
      "Das Buch von von Neumann und Morgenstern von 1944 machte Interessenkonflikte zu einem mathematischen Gegenstand. Nash beschrieb 1950 ein Gleichgewicht: eine Menge von Wahlentscheidungen, bei der niemand gewinnt, wenn er allein die Strategie wechselt.",
    uses: "Auktionen, Verkehr, Evolution, Märkte und Strategie im Kalten Krieg. Es ist ein Modell von Menschen, die wissen, dass die anderen mitdenken. Es ist nicht die Behauptung, dass Menschen sich immer so verhalten.",
  },
  {
    id: "lorenz",
    scene: "orbits",
    chapter: "modern",
    label: "1963",
    title: "Regeln ohne lange Vorhersage",
    people: "Edward Lorenz",
    place: "MIT",
    summary:
      "Eine winzige Änderung der Startzahlen eines Wettermodells wuchs zu einer anderen Vorhersage. Lorenz war dem deterministischen Chaos begegnet: Ein System kann exakten Regeln gehorchen und in der Praxis doch unvorhersagbar sein, weil der Anfang nie genau genug bekannt ist.",
    uses: "Das Wetter hat einen Horizont, hinter dem mehr Rechenkraft nicht rettet. Dieselbe Überraschung zeigt sich in Populationen, Schaltungen und einem Doppelpendel. Der „Schmetterlingseffekt“ ist dieses Ergebnis, in die Alltagssprache gelockert.",
  },
  {
    id: "fft",
    scene: "orbits",
    chapter: "modern",
    label: "1965",
    title: "Fourier, schnell gemacht",
    people: "James Cooley und John Tukey; Gauß hatte eine Fassung und veröffentlichte sie nicht als Verfahren",
    place: "Vereinigte Staaten",
    summary:
      "Fouriers Zerlegung war mächtig und langsam. Cooley und Tukey beschrieben einen Weg, sie in weit weniger Schritten zu rechnen, schnell genug für echte Signale auf den Computern der 1960er Jahre. Gauß hatte einen verwandten Trick von Hand an astronomischen Daten benutzt.",
    uses: "Ton, Radar, medizinische Bildgebung, Erdbeben und das Multiplizieren riesiger Zahlen. Es ist einer der Algorithmen, die die moderne Welt ständig laufen lässt, ohne ihn zu nennen.",
  },
  {
    id: "mandelbrot",
    scene: "orbits",
    chapter: "modern",
    label: "1975",
    title: "Rauheit mit einer Regel",
    people: "Benoît Mandelbrot; frühere Bilder von Gaston Julia und Pierre Fatou",
    place: "IBM und Frankreich",
    formula: "z_{n+1}=z_{n}^{2}+c",
    summary:
      "Mandelbrot sammelte Küsten, Wolken, Preiskurven und eine inzwischen berühmte Menge unter einer Idee: Detail, das beim Hineinzoomen eine Familienähnlichkeit behält. Die Mandelbrot-Menge katalogisiert, welche Werte von c diese Iteration nicht entkommen lassen.",
    uses: "Computergrafik, manche Antennen und eine Sprache für natürliche Rauheit, die glatte klassische Kurven nie ganz hatten.",
  },
  {
    id: "rsa",
    scene: "orbits",
    chapter: "modern",
    label: "1976–1977",
    title: "Ein Schloss mit öffentlichem Schlüssel",
    people: "Whitfield Diffie, Martin Hellman, Ralph Merkle; Rivest, Shamir und Adleman. Frühere geheime Arbeit beim GCHQ von James Ellis, Clifford Cocks und Malcolm Williamson",
    place: "Stanford, MIT und Cheltenham",
    formula: "c \\equiv m^{e} \\pmod{n}",
    summary:
      "Diffie und Hellman zeigten 1976, wie zwei Fremde in der Öffentlichkeit ein Geheimnis vereinbaren können. RSA, 1977 veröffentlicht, lässt einen Schlüssel weitergeben, der eine Nachricht so verschließt, dass nur der private Schlüssel sie öffnet. Der britische Geheimdienst hatte dieselben Ideen gefunden und geheim gehalten.",
    uses: "Sichere Websites, Signaturen auf Software-Aktualisierungen und private Nachrichten. Das Schloss ist Mathematik, und es hält nur, solange gewisse Probleme schwer bleiben — deshalb interessieren Primzahlen noch immer eine Bank.",
  },
  {
    id: "four-color",
    scene: "orbits",
    chapter: "modern",
    label: "1976",
    title: "Vier Farben genügen",
    people: "Kenneth Appel und Wolfgang Haken",
    place: "Vereinigte Staaten",
    formula: "\\chi \\le 4",
    summary:
      "Jede Karte in der Ebene lässt sich mit vier Farben so färben, dass Gebiete mit gemeinsamer Grenze nicht dieselbe Farbe teilen. Der Beweis reduzierte die Frage auf einen großen Stapel von Fällen und ließ sie vom Computer prüfen. Es war der erste berühmte Satz, dem viele Mathematiker zum Teil vertrauen mussten, weil eine Maschine es sagte.",
    uses: "Eine Tatsache über Karten und ein Wendepunkt darin, was als Beweis gilt. Spätere Beweise machten die Computerprüfung kleiner. Länder werden Punkte, gemeinsame Grenzen werden Linien.",
  },
  {
    id: "wiles",
    scene: "orbits",
    chapter: "now",
    label: "1995",
    title: "Fermats letzter Satz",
    people: "Andrew Wiles, mit Richard Taylor; die Behauptung stammt von Pierre de Fermat, 1637",
    place: "Princeton",
    formula: "a^{n}+b^{n}=c^{n}",
    summary:
      "Fermat schrieb, für Potenzen höher als Quadrate habe diese Gleichung keine positiven ganzzahligen Lösungen, und der Rand sei zu schmal für seinen Beweis. Es dauerte 358 Jahre. Wiles bewies es, indem er elliptische Kurven mit Modulformen verband, einen Weg, den Fermat nicht hätte sehen können. Für n größer als 2 gibt es kein solches Tripel.",
    uses: "Der Satz selbst baut keine Brücken. Die elliptischen Kurven im Beweis helfen heute, Kommunikation zu verschließen. Die Randnotiz ist auch eine Geschichte darüber, wie ein Satz ein ganzes Gebiet lenken kann.",
  },
  {
    id: "millennium",
    scene: "orbits",
    chapter: "now",
    label: "2000",
    title: "Sieben Probleme",
    people: "Das Clay Mathematics Institute; die Probleme stammen von vielen Mathematikern",
    place: "Paris und Cambridge, Massachusetts",
    summary:
      "Sieben Probleme wurden ausgeschrieben, jedes mit einem Preis: P gegen NP, die Hodge-Vermutung, die Poincaré-Vermutung, die Riemannsche Vermutung, Yang-Mills und die Massenlücke, Navier-Stokes sowie Birch und Swinnerton-Dyer. Sie sind ein Porträt dessen, was das Fach noch nicht weiß. Nur die Poincaré-Vermutung ist entschieden.",
    uses: "P gegen NP fragt, ob jedes Problem, dessen Antwort leicht zu prüfen ist, auch leicht zu lösen ist. Wäre die überraschende Antwort ja, müsste ein großer Teil der Kryptografie neu gebaut werden. Fast alle erwarten nein. Erwarten ist kein Beweis.",
  },
  {
    id: "perelman",
    scene: "orbits",
    chapter: "now",
    label: "2002–2003",
    title: "Die dreidimensionale Sphäre",
    people: "Grigori Perelman, der ein Programm von Richard Hamilton vollendet; die Frage ist die von Henri Poincaré, 1904",
    place: "Sankt Petersburg",
    summary:
      "Poincaré fragte, ob eine endliche dreidimensionale Form ohne Löcher und ohne Rand eine Sphäre sein muss. Perelman bewies, dass sie es muss, indem sich die Krümmung unter dem Ricci-Fluss glättet. Er lehnte die Fields-Medaille und den Clay-Preis ab.",
    uses: "Es ordnet die möglichen globalen Formen des dreidimensionalen Raums. Das Verfahren hat die Geometrie weit über die eine Frage hinaus beeinflusst. Ein fertiger Beweis kann leise ankommen, als Arbeiten, die online gestellt werden.",
  },
  {
    id: "langlands",
    scene: "orbits",
    chapter: "now",
    label: "2024",
    title: "Geometrisches Langlands",
    people: "Dennis Gaitsgory, Sam Raskin und eine große Zusammenarbeit",
    place: "Ein internationales Projekt",
    summary:
      "Das Langlands-Programm ist ein Netz von Vermutungen, das Zahlentheorie, Geometrie und Symmetrie verbindet. Man nennt es manchmal eine große vereinheitlichte Theorie, und das ist ein Slogan, der kleiner ist als die Arbeit. 2024 vollendeten Gaitsgory, Raskin und ihre Mitarbeitenden einen Beweis der geometrischen Form der Entsprechung.",
    uses: "Es wird dieses Jahr nicht in einer Telefon-App auftauchen. Es ändert, welche mathematischen Objekte sich ineinander übersetzen dürfen — der gewöhnliche Weg, auf dem dieses Fach Werkzeuge wachsen lässt, ohne die es später nicht auskommt.",
  },
  {
    id: "kakeya",
    scene: "orbits",
    chapter: "now",
    label: "2025",
    title: "Eine Nadel in jeder Richtung",
    people: "Hong Wang und Joshua Zahl",
    place: "Ein gemeinsames Ergebnis, 2025 angekündigt",
    summary:
      "Eine Kakeya-Menge hält eine Einheitsnadel, die in jede mögliche Richtung zeigt. Wie klein kann diese Menge sein? Die Ebene war längst geklärt. In drei Dimensionen blieb die Frage offen, bis Wang und Zahl 2025 einen Beweis ankündigten, dass eine solche Menge in dem Sinn groß sein muss, den die Vermutung verlangte.",
    uses: "Es sieht aus wie eine Kuriosität über eine drehende Nadel. Die Techniken sitzen neben der Fourier-Analysis, die Bildgebung und Signalverarbeitung speist. Eine saubere geometrische Tatsache wird oft ein Werkzeug.",
  },
  {
    id: "noperthedron",
    scene: "orbits",
    chapter: "now",
    label: "2025",
    title: "Eine Form, die nicht durch sich selbst passt",
    people: "Geometer zur Rupert-Eigenschaft; daneben 2025 die Konstruktion eines monostabilen Tetraeders",
    place: "Berichtet 2025",
    summary:
      "Viele konvexe Formen, sogar ein Würfel, können durch ein Loch fallen, das in eine Kopie von ihnen geschnitten ist. Eine Arbeit von 2025 zeigte das Noperthedron — 90 Ecken und 152 Flächen — als konvexen Körper, der das nicht kann. Im selben Jahr bauten Mathematiker ein Tetraeder, das nur auf einer seiner vier Flächen liegen bleibt und von den anderen kippt.",
    uses: "Packen, Fertigung und Robotik müssen wissen, wie ein Gegenstand ruhen oder durch eine Öffnung rutschen kann. „Einfache Formen“ sind kein abgeschlossenes Thema.",
  },
  {
    id: "machines-2026",
    scene: "orbits",
    chapter: "now",
    label: "2024–2026",
    title: "Maschinen, die Beweise entwerfen",
    people: "Mathematiker und KI-Forschungsgruppen; das Prüfen bleibt eine menschliche Arbeit",
    place: "Weltweit",
    summary:
      "Beweisassistenten wie Lean lassen einen Computer jeden Schritt einer Argumentation prüfen. 2024 erreichten DeepMinds AlphaProof und AlphaGeometry 2 Silbermedaillen-Niveau bei der Internationalen Mathematik-Olympiade. Bis 2026 veröffentlichten Labore maschinengeschriebene Manuskripte, die Lösungen oder Gegenbeispiele zu berühmten Problemen behaupten, darunter Ankündigungen, die die Riemannsche Vermutung berühren. Stand Dezember 2026 wurden die dramatischen Behauptungen noch gelesen, repariert und in manchen Fällen bezweifelt.",
    uses: "Sehr lange Beweise prüfen, Gegenbeispiele jagen und Routine-Schritte beschleunigen. Eine Datei, die sich übersetzen lässt, ist noch kein Konsens. Mathematik bewegt sich noch immer erst, wenn andere der Überlegung folgen können.",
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
