/* ==========================================================================
   Rampenissens Adventskaos – DATA
   --------------------------------------------------------------------------
   Her redigerer du alt innholdet i spillet: luker, gåter, koder og replikker.
   Du trenger ikke å røre script.js for å endre tekster.

   Tips til maler i tekstene (settes inn automatisk av spillet):
     {dag}      lukens nummer
     {tittel}   lukens tittel
     {idag}     dagens dato (tall)
     {dato}     dagens dato som tekst, f.eks. «26. november»
     {mal}, {tid}, {igjen}, {maks}, {trekk}, {svar}  (brukes i enkelte spill)

   Replikker som er en liste ([...]) velges tilfeldig hver gang.
   ========================================================================== */

window.RAMPENISSE_DATA = {

  /* ------------------------------------------------------------------------
     MODUSER – de to kalenderne man kan bytte mellom
     ------------------------------------------------------------------------ */
  moduser: {
    desember: {
      navn: "Desember-kalender (24 luker)",
      antall: 24,
      lagringsnokkel: "rampenisse-fremgang-desember"
    },
    test: {
      navn: "Test-verksted (10 prøveluker)",
      antall: 10,
      lagringsnokkel: "rampenisse-fremgang-test"
    }
  },

  /* ------------------------------------------------------------------------
     JULEPYNT – én pynt per luke (rekkefølge = lukenummer 1, 2, 3 …)
     Dukker opp på juletreet når luken er fullført.
     ------------------------------------------------------------------------ */
  pynt: [
    { emoji: "🔴", navn: "rød julekule" },
    { emoji: "🔔", navn: "bjelle" },
    { emoji: "🍬", navn: "godteri" },
    { emoji: "🟡", navn: "gylden julekule" },
    { emoji: "🎁", navn: "pakke" },
    { emoji: "❄️", navn: "snøkrystall" },
    { emoji: "🔵", navn: "blå julekule" },
    { emoji: "🧦", navn: "julestrømpe" },
    { emoji: "🍪", navn: "pepperkake" },
    { emoji: "🟣", navn: "lilla julekule" },
    { emoji: "🕯️", navn: "lys" },
    { emoji: "🦌", navn: "rein" },
    { emoji: "🟠", navn: "oransje julekule" },
    { emoji: "⛄", navn: "snømann" },
    { emoji: "🎅", navn: "nisse" },
    { emoji: "🧸", navn: "bamse" },
    { emoji: "🎀", navn: "sløyfe" },
    { emoji: "🍭", navn: "slikkepott" },
    { emoji: "🍎", navn: "eple" },
    { emoji: "🧣", navn: "skjerf" },
    { emoji: "🧤", navn: "votter" },
    { emoji: "🎶", navn: "julesang" },
    { emoji: "🥛", navn: "melk til nissen" },
    { emoji: "🌰", navn: "nøtt" }
  ],

  /* ------------------------------------------------------------------------
     MEMORY – kortene som kan brukes (en luke kan overstyre med «emojier»)
     ------------------------------------------------------------------------ */
  memoryEmojier: [
    { emoji: "🎄", navn: "juletre" },
    { emoji: "🎅", navn: "nisse" },
    { emoji: "🎁", navn: "gave" },
    { emoji: "⛄", navn: "snømann" },
    { emoji: "🦌", navn: "rein" },
    { emoji: "🔔", navn: "bjelle" },
    { emoji: "🍪", navn: "julekake" },
    { emoji: "🧦", navn: "sokk" }
  ],

  /* ------------------------------------------------------------------------
     REPLIKKER – det rampenissen sier i snakkeboblen
     ------------------------------------------------------------------------ */
  replikker: {
    velkommen: [
      "Hihi! Velkommen til kalenderen min! Jeg har gjemt litt kaos i hver luke.",
      "Ah, endelig besøk! Pass deg for lukene – jeg har rotet litt med dem.",
      "Ho ho … eh, hihihi! Jeg er Rampenissen. Ikke tell pepperkakene mine!"
    ],
    velkommenFoerDesember: [
      "Det er ikke desember ennå! Jeg har låst alle lukene og gjemt nøkkelen i grøten.",
      "Hysj, du er tidlig ute! Prøv Test-verkstedet mens du venter på desember.",
      "Alle lukene er låst, hihi. Men du får gjerne prøve å banke på!"
    ],
    velkommenTest: [
      "Velkommen til verkstedet mitt! Her er alle lukene åpne – test så mye du vil.",
      "Test-verkstedet! Her kan du prøve spillene mine uten å vente på desember.",
      "Her inne er det alltid åpent. Ikke rør de blanke knappene … eller jo, gjør det!"
    ],
    tomgang: [
      "Psst … har du sett pepperkakene mine? Jeg bare spør.",
      "Jeg har byttet om på tallene i noen av lukene. Kanskje.",
      "Det er kaldt ute. Heldigvis har jeg ullsokker. Og to til i lommen.",
      "Hvis du hører bjeller, er det bare meg som øver på å se uskyldig ut.",
      "Jeg lover at jeg ikke har knytt skolissene dine sammen. Sjekk likevel."
    ],
    utenforDesember: [
      "Luke {dag}? Den er låst! Kom tilbake i desember, så skal jeg kanskje åpne den.",
      "Nei nei nei! Det er {dato}, ikke desember. Nissen sier nei!",
      "Hihi, du prøvde! Luke {dag} er låst, og nøkkelen er spist av en reinsdyr.",
      "Jeg har limt igjen luke {dag} med pepperkakedeig. Du må vente til desember!",
      "Ikke kikk! Luke {dag} er full av overraskelser, og de er ikke ferdige ennå."
    ],
    forTidlig: [
      "Luke {dag} åpner først {dag}. desember! I dag er det bare den {idag}.",
      "Tålmodighet, kjære venn! Du må vente til {dag}. desember.",
      "Hihi, luke {dag} rister av iver, men den må vente til riktig dato!",
      "Ingen juksing! Kom tilbake {dag}. desember, så er luke {dag} din."
    ],
    seier: [
      "Hmpf! Det gikk … ikke så verst. Du får en ny julepynt på treet!",
      "Imponerende! Nesten like lur som meg. Nesten.",
      "Luken er åpnet! Jeg ga deg en pynt. Ikke si det til de andre nissene.",
      "Bravo! Treet ser mye finere ut nå."
    ],
    igjenFullfort: [
      "Du har allerede løst denne, men jeg elsker en omkamp!",
      "Samme luke igjen? Ja ja, jeg lar deg få æren – igjen.",
      "Å spille på nytt er lov! Men du får ikke ekstra pynt, hihi."
    ],
    etterSeier: [
      "Se på treet! Der kom det en ny pynt!",
      "Treet ser finere ut for hver luke. Fortsett sånn!",
      "En luke mindre å åpne – og ett kaos mer å gjøre!"
    ],
    alleFullfort: [
      "ALLE luker er åpnet! Stjernen lyser på toppen av treet. God jul fra Rampenissen!"
    ],
    nullstilt: [
      "Puff! Alt er borte. Tavlen er visket ren, hihi.",
      "Alt er nullstilt. Jeg skal late som om jeg aldri har sett deg før."
    ],
    lydPaa: ["Lyden er på! Nå hører alle når jeg lurer deg."],
    lydAv: ["Lyden er av. Jeg kan hviske kaos i stedet."],
    byttetTilTest: ["Test-verkstedet! Her er alle lukene åpne uansett dato."],
    byttetTilDesember: ["Tilbake til den ekte kalenderen! Nå gjelder datoen."],

    gate: {
      intro: [
        "Her er gåten min! Klarer du den?",
        "Hihi, denne er vrien. Skriv svaret ditt under!"
      ],
      tomt: ["Du må skrive noe da! Jeg kan ikke lese tanker. Bare tankene til reinsdyr."],
      feil: [
        "Feil, feil, feil! Men jeg har et hint til deg.",
        "Nei! Prøv igjen – tenk jul.",
        "Hihi, nesten! (Det var det ikke.)"
      ],
      riktig: [
        "RIKTIG! Hvordan visste du det?!",
        "Ja! Du er jammen smart.",
        "Det stemmer! Åh, jeg som trodde jeg hadde lurt deg."
      ],
      visSvar: ["Ok, ok! Jeg viser svaret. Men du må skrive det selv!"]
    },

    memory: {
      intro: [
        "Finn alle parene! Jeg har byttet om på kortene mens du ikke så.",
        "Memory! Vend to kort om gangen. Fuskere får kull i sokken."
      ],
      par: ["Et par! Godt øye!", "Der satt den!", "Hihi, akkurat de to!"],
      feil: ["Ikke likt!", "Nesten …", "Oi, det gikk skeis!"],
      riktig: [
        "Alle parene er funnet på {trekk} trekk! Imponerende!",
        "Du fant alle sammen! Jeg må visst gjemme dem bedre neste gang."
      ]
    },

    fang: {
      intro: [
        "Fang {mal} julekaker på {tid} sekunder! Pass deg for kullbitene!",
        "Julekakeregn! Klikk på kakene – men IKKE på kullet!"
      ],
      kull: ["Aj! Kull! Du mister tid!", "Kull i sokken! -{straff} sekunder.", "Æsj, det var kull!"],
      tapt: [
        "Tiden er ute! Du fikk {fanget} av {mal}. Prøv igjen!",
        "Æsj, for langsom! Jeg spiste resten av kakene."
      ],
      riktig: [
        "{mal} kaker! Du er en ekte kakefanger!",
        "Fanget! Jeg ble helt andpusten av å se på."
      ]
    },

    kode: {
      intro: [
        "Hengelåsen min har en tresifret kode. Les ledetrådene og gjett!",
        "Kan du knekke koden? Jeg skal si om tallet er for høyt eller for lavt."
      ],
      ugyldig: ["Koden har akkurat tre sifre! Ikke fler, ikke færre."],
      forHoyt: ["For høyt!", "Nei, det er et mindre tall.", "Lavere, lavere!"],
      forLavt: ["For lavt!", "Nei, det er et større tall.", "Høyere, høyere!"],
      tomForForsok: [
        "Ingen forsøk igjen! Hengelåsen smekket igjen. Men du kan prøve på nytt."
      ],
      riktig: [
        "KLIKK! Låsen spratt opp! Hvordan klarte du det?!",
        "Koden var riktig! Jeg må bytte lås."
      ]
    }
  },

  /* ------------------------------------------------------------------------
     LUKER
     ------------------------------------------------------------------------
     Felles felt for alle luker:
       dag      lukens nummer (må gå 1, 2, 3 … i rekkefølge)
       type     "gate" | "memory" | "fang" | "kode"
       tittel   vises øverst i vinduet
       intro    (valgfritt) det nissen sier når luken åpnes
       seier    (valgfritt) det nissen sier når luken er løst

     Felt for "gate" (gåte):
       sporsmal  selve gåten
       svar      liste med godkjente svar, f.eks. ["snø", "snøen"]
                 (store/små bokstaver, «en/ei/et» foran og æ/ø/å spiller ingen rolle)
       hint      vises etter første feil svar

     Felt for "memory":
       rader, kolonner   f.eks. 3 og 4 (12 kort = 6 par) eller 4 og 4 (8 par)
       emojier           (valgfritt) liste med emojier, f.eks. ["🎄","🎅", …]

     Felt for "fang" (fang gjenstandene):
       mal         antall julekaker som skal fanges (standard 10)
       tid         sekunder (standard 15)
       fart        hvor fort ting faller, i piksler per sekund (standard 140)
       intervall   millisekunder mellom hver gjenstand (standard 650)
       kullAndel   andel kullbiter, 0–1 (standard 0.25)
       tidsstraff  sekunder man mister ved kull (standard 2)

     Felt for "kode" (kodeknekker):
       kode           tresifret kode som tekst, f.eks. "247"
       ledetraader    liste med tekster som hjelper spilleren
       maksForsok     antall gjetninger (standard 10)
     ------------------------------------------------------------------------ */
  luker: {

    /* ----------------------- DESEMBER (24 luker) ----------------------- */
    desember: [
      {
        dag: 1, type: "gate", tittel: "Gåten om det hvite",
        sporsmal: "Jeg faller, men blir aldri skadet. Hva er jeg?",
        svar: ["snø", "snøen"],
        hint: "Det er hvitt og kaldt, og du kan lage en mann av det.",
        seier: "Snø! Selvfølgelig. Jeg har rikelig av den i lommene."
      },
      {
        dag: 2, type: "memory", tittel: "Minnekaos", rader: 3, kolonner: 4,
        seier: "Fantastisk hukommelse! Kanskje du kan huske hvor jeg gjemte pepperkakene?"
      },
      {
        dag: 3, type: "fang", tittel: "Julekakeregn",
        mal: 10, tid: 15, fart: 120, intervall: 700, kullAndel: 0.2,
        seier: "Mmm, kaker! Jeg tok en liten en mens du ikke så."
      },
      {
        dag: 4, type: "kode", tittel: "Nissens hengelås",
        kode: "358", maksForsok: 10,
        ledetraader: [
          "Sifrene stiger fra venstre mot høyre.",
          "Summen av de tre sifrene er 16.",
          "Det midterste sifferet er et oddetall."
        ],
        seier: "Låsen åpnet seg! Jeg må visst skaffe en bedre en."
      },
      {
        dag: 5, type: "gate", tittel: "Gåten om gulroten",
        sporsmal: "Jeg står ute hele vinteren, har gulrot til nese og smelter når våren kommer. Hvem er jeg?",
        svar: ["snømann", "snømannen", "snøgubbe"],
        hint: "Du lager meg av tre store snøballer.",
        seier: "Snømannen! Han er faktisk en god venn av meg."
      },
      {
        dag: 6, type: "memory", tittel: "Nissens minnespill", rader: 3, kolonner: 4,
        seier: "Så bra! Du har et minne som en elefant. En juleelefant."
      },
      {
        dag: 7, type: "fang", tittel: "Fang kakene!",
        mal: 10, tid: 15, fart: 140, intervall: 650, kullAndel: 0.25,
        seier: "Du er raskere enn en rein på sukker!"
      },
      {
        dag: 8, type: "kode", tittel: "Kodeknekkeren",
        kode: "729", maksForsok: 9,
        ledetraader: [
          "Første siffer er et primtall.",
          "Det siste sifferet er det største av de tre.",
          "Summen av sifrene er 18."
        ],
        seier: "Perfekt! Du ville vært en fin innbruddstyv. Altså, en snill en."
      },
      {
        dag: 9, type: "gate", tittel: "Gåten i stua",
        sporsmal: "Hva har mange kuler, men ingen kan spille med dem, og står midt i stua i desember?",
        svar: ["juletre", "juletreet", "gran", "grantre", "grana"],
        hint: "Det er grønt og får en stjerne på toppen.",
        seier: "Juletreet! Ikke rør de nederste kulene – de er mine."
      },
      {
        dag: 10, type: "memory", tittel: "Stort minnespill", rader: 4, kolonner: 4,
        seier: "Åtte par! Hjernen din er i toppform."
      },
      {
        dag: 11, type: "fang", tittel: "Kakestorm",
        mal: 10, tid: 15, fart: 160, intervall: 600, kullAndel: 0.28,
        seier: "Wow, for en storm! Og du kom ut uten kull i håret."
      },
      {
        dag: 12, type: "kode", tittel: "Gavekoden",
        kode: "416", maksForsok: 8,
        ledetraader: [
          "Summen av de tre sifrene er 11.",
          "Det midterste sifferet er det minste.",
          "Første og siste siffer er begge partall."
        ],
        seier: "Gavene er dine! Altså, ikke alle. Bare ideen om dem."
      },
      {
        dag: 13, type: "gate", tittel: "Gåten om reisen",
        sporsmal: "Jeg har åtte reinsdyr foran meg og en mann i rødt bak meg. Jeg har ingen hjul, men glir over snøen. Hva er jeg?",
        svar: ["slede", "sleden", "kjelke", "julenissens slede", "nissens slede"],
        hint: "Nissen bruker den når han skal dele ut gaver.",
        seier: "Sleden! Jeg fikk lov å kjøre den en gang. Det gikk … ok."
      },
      {
        dag: 14, type: "memory", tittel: "Minnekaos for viderekomne", rader: 4, kolonner: 4,
        seier: "Du ser alt! Jeg kan ikke gjemme noe for deg."
      },
      {
        dag: 15, type: "fang", tittel: "Kakefest",
        mal: 10, tid: 15, fart: 180, intervall: 560, kullAndel: 0.3,
        seier: "Halvveis i desember og du fanger kaker som en proff!"
      },
      {
        dag: 16, type: "kode", tittel: "Hemmelig nissekode",
        kode: "960", maksForsok: 8,
        ledetraader: [
          "Sifrene synker fra venstre mot høyre.",
          "Tallet kan deles på 10.",
          "Summen av sifrene er 15."
        ],
        seier: "Nissekoden er knekt! Ikke fortell den til noen."
      },
      {
        dag: 17, type: "gate", tittel: "Gåten på døra",
        sporsmal: "Jeg henger på døra, er rund og grønn, og har ofte en rød sløyfe. Hva er jeg?",
        svar: ["julekrans", "krans", "dørkrans", "adventskrans"],
        hint: "Den er rund, ligner en ring, og er laget av grønne kvister.",
        seier: "En krans! Jeg har prøvd å bruke den som hatt. Det gikk dårlig."
      },
      {
        dag: 18, type: "memory", tittel: "Nissens minnetest", rader: 4, kolonner: 4,
        seier: "Strålende! Nå trenger du ikke huskelapp lenger."
      },
      {
        dag: 19, type: "fang", tittel: "Kakeregn i fullt kaos",
        mal: 10, tid: 15, fart: 200, intervall: 520, kullAndel: 0.3,
        seier: "Du er nesten like rask som meg. Nesten."
      },
      {
        dag: 20, type: "kode", tittel: "Lås nummer fem",
        kode: "682", maksForsok: 7,
        ledetraader: [
          "Alle tre sifrene er partall.",
          "Det midterste sifferet er størst.",
          "Summen av sifrene er 16."
        ],
        seier: "Så flink! Jeg har bare én lås igjen."
      },
      {
        dag: 21, type: "gate", tittel: "Gåten om lyset",
        sporsmal: "Jeg lyser, men er ikke en lampe. Jeg smelter mens jeg lyser, og jeg står i adventsstaken. Hva er jeg?",
        svar: ["lys", "stearinlys", "adventslys", "lyset", "kubbelys"],
        hint: "Du tenner meg med fyrstikk.",
        seier: "Et lys! Det lyser opp mørketiden. Og nissens lue."
      },
      {
        dag: 22, type: "memory", tittel: "Julemaraton-memory", rader: 4, kolonner: 4,
        seier: "To dager igjen! Du har holdt ut helt hit."
      },
      {
        dag: 23, type: "fang", tittel: "Lillejulaften-kaos",
        mal: 10, tid: 15, fart: 230, intervall: 480, kullAndel: 0.33,
        seier: "Lillejulaften er reddet! Nå gjenstår bare den store dagen."
      },
      {
        dag: 24, type: "kode", tittel: "Julaftens store lås",
        kode: "275", maksForsok: 6,
        ledetraader: [
          "Første siffer er partall, de to andre er oddetall.",
          "Det midterste sifferet er størst, men mindre enn 8.",
          "Summen av sifrene er 14.",
          "Første siffer er mindre enn siste siffer."
        ],
        seier: "GOD JUL! Du løste den siste luken. Rampenissen bukker dypt."
      }
    ],

    /* ----------------------- TEST-VERKSTED (10 luker) ----------------------- */
    test: [
      {
        dag: 1, type: "gate", tittel: "Testgåte: bakeriet",
        sporsmal: "Jeg er brun og krydret, formet som hjerter og menn, og jeg henger gjerne i juletreet. Hva er jeg?",
        svar: ["pepperkake", "pepperkaka", "pepperkaker"],
        hint: "Du baker den av deig med ingefær og kanel."
      },
      {
        dag: 2, type: "memory", tittel: "Test: lite memory", rader: 3, kolonner: 4
      },
      {
        dag: 3, type: "fang", tittel: "Test: rolig kakeregn",
        mal: 10, tid: 15, fart: 110, intervall: 750, kullAndel: 0.15
      },
      {
        dag: 4, type: "kode", tittel: "Test: enkel lås",
        kode: "247", maksForsok: 10,
        ledetraader: [
          "Første siffer er partall.",
          "Summen av sifrene er 13.",
          "Alle tre sifrene er ulike."
        ]
      },
      {
        dag: 5, type: "gate", tittel: "Testgåte: grøten",
        sporsmal: "Jeg gjemmer meg i risengrøten, og den som finner meg, får marsipangris. Hva er jeg?",
        svar: ["mandel", "mandelen", "mandelgave"],
        hint: "Det er en nøtt som begynner på M."
      },
      {
        dag: 6, type: "memory", tittel: "Test: stort memory", rader: 4, kolonner: 4
      },
      {
        dag: 7, type: "fang", tittel: "Test: fort og kullrikt",
        mal: 10, tid: 15, fart: 200, intervall: 500, kullAndel: 0.35
      },
      {
        dag: 8, type: "kode", tittel: "Test: vanskelig lås",
        kode: "531", maksForsok: 8,
        ledetraader: [
          "Sifrene synker fra venstre mot høyre.",
          "Alle tre sifrene er oddetall.",
          "Summen av sifrene er 9."
        ]
      },
      {
        dag: 9, type: "gate", tittel: "Testgåte: pipa",
        sporsmal: "Jeg kommer ned pipa, men jeg er ikke røyk. Hvem er jeg?",
        svar: ["julenissen", "nissen", "nisse", "julenisse", "santa"],
        hint: "Han er rød og har en stor sekk."
      },
      {
        dag: 10, type: "fang", tittel: "Test: kullregn",
        mal: 10, tid: 15, fart: 150, intervall: 600, kullAndel: 0.45, tidsstraff: 3
      }
    ]
  }
};
