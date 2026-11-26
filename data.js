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
     TILBEHØR – låses opp på nissen etter hvert som luker løses
     krever = antall fullførte luker som trengs
     id må være en av: solbriller, hodetelefoner, skjerf, gullkjede
     ------------------------------------------------------------------------ */
  tilbehor: {
    desember: [
      { id: "solbriller", navn: "Solbriller", emoji: "🕶️", krever: 6,
        melding: "Solbriller. Nå ser jeg ut som han som vet hva som skjer. Jeg vet ikke hva som skjer." },
      { id: "hodetelefoner", navn: "Hodetelefoner", emoji: "🎧", krever: 12,
        melding: "Hodetelefoner. Endelig kan jeg ignorere deg på en profesjonell måte." },
      { id: "skjerf", navn: "Skjerf", emoji: "🧣", krever: 18,
        melding: "Skjerf. Det er kaldt her. Det har vært kaldt her hele tiden." },
      { id: "gullkjede", navn: "Gullkjede", emoji: "⛓️", krever: 24,
        melding: "Gullkjede. Jeg er offisielt ferdig. Ingen kan stoppe meg nå." }
    ],
    test: [
      { id: "solbriller", navn: "Solbriller", emoji: "🕶️", krever: 3,
        melding: "Solbriller. Nå ser jeg ut som han som vet hva som skjer." },
      { id: "hodetelefoner", navn: "Hodetelefoner", emoji: "🎧", krever: 6,
        melding: "Hodetelefoner. Endelig kan jeg ignorere deg på en profesjonell måte." },
      { id: "skjerf", navn: "Skjerf", emoji: "🧣", krever: 8,
        melding: "Skjerf. Det er kaldt her. Det har vært kaldt her hele tiden." },
      { id: "gullkjede", navn: "Gullkjede", emoji: "⛓️", krever: 10,
        melding: "Gullkjede. Jeg er offisielt ferdig." }
    ]
  },

  /* ------------------------------------------------------------------------
     REPLIKKER – det rampenissen sier i snakkeboblen
     Uttrykket i ansiktet (skeptisk, øyerulling, blunk, smerte, sjokk, tunge,
     sover …) velges av spillet ut fra hva spilleren gjør.
     ------------------------------------------------------------------------ */
  replikker: {
    velkommen: [
      "Å, besøk. Jeg hadde nesten begynt å snakke med juletreet.",
      "Hei. Jeg er Rampenissen. Ja, jeg satt her før du kom.",
      "Velkommen. Lukene er litt rotete. Jeg skylder på reinsdyrene."
    ],
    velkommenFoerDesember: [
      "Det er ikke desember. Jeg har låst alt. Nøkkelen er … et sted. Kanskje.",
      "Du er tidlig ute. Jeg også, men jeg bor her.",
      "Alle lukene er låste. Prøv Test-verkstedet mens du venter. Eller stirr på meg. Valget er ditt."
    ],
    velkommenTest: [
      "Test-verkstedet. Her får du prøve alt uten å vente. Vær så god.",
      "Alt er åpent her. Jeg har ingen planer om å stoppe deg.",
      "Verkstedet. Ingen forventninger, ingen datoer, bare kaos."
    ],
    tomgang: [
      "Jeg ser deg ikke stirre. Jeg bare vet det.",
      "Jeg har tenkt på noe. Nei, det var ingenting.",
      "Treet har aldri sagt noe. Jeg respekterer det.",
      "Hvis du leter etter pepperkakene, har jeg ikke sett dem. Ikke spør igjen.",
      "Fin dag for å gjøre ingenting. Jeg har gjort det i tre uker nå."
    ],
    utenforDesember: [
      "Luke {dag}? Låst. Det er {dato}, ikke desember. Ikke min feil.",
      "Nei. Luke {dag} er låst. Jeg prøver å ikke ta det personlig.",
      "Du kan trykke så mange ganger du vil. Luke {dag} åpner ikke. Jeg har testet.",
      "Luke {dag} er forseglet. Jeg limte den. Med pepperkakedeig. Ikke spør.",
      "Kom tilbake i desember. Jeg bor fortsatt her."
    ],
    forTidlig: [
      "Luke {dag} åpner {dag}. desember. I dag er det den {idag}. Det er ikke avansert matte.",
      "Nei. Luke {dag} er ikke din ennå. Kom tilbake {dag}. desember.",
      "Tålmodighet. Jeg hører om det, men har aldri sett det. Vent til {dag}. desember.",
      "Juks gjelder ikke. Luke {dag} åpner {dag}. desember."
    ],
    seier: [
      "Greit. Du løste den. Her er pynt. Ikke si at jeg aldri gir deg noe.",
      "Wow. Fantastisk. Jeg er helt … ok. Her er pynten din.",
      "Du klarte det. Jeg er mindre overrasket enn jeg skulle ønske.",
      "Bra. Nå ser treet litt mindre trist ut."
    ],
    igjenFullfort: [
      "Du har allerede løst denne. Men jeg dømmer ikke. Mye.",
      "Omkamp? Greit. Ingen ekstra pynt, men heder og ære.",
      "Samme luke igjen. Rutiner er viktig."
    ],
    etterSeier: [
      "Se. Pynt. Det er ikke mye, men det er jul.",
      "Treet ser bedre ut. Jeg har ingen kommentar. Bortsett fra denne.",
      "En luke mindre. Jeg gleder meg til det blir min tur til å gjøre noe."
    ],
    alleFullfort: [
      "Alle luker er åpnet. Stjernen lyser. Jeg er stolt. Ikke fortell noen at jeg sa det."
    ],
    nullstilt: [
      "Borte. Alt. Jeg lover å ikke si noe om det.",
      "Alt er nullstilt. Vi later som om vi aldri møttes."
    ],
    lydPaa: ["Lyd på. Nå hører alle hvor dårlig jeg er til å være diskret."],
    lydAv: ["Lyd av. Fred. Endelig."],
    byttetTilTest: ["Test-verkstedet. Her er alle luker åpne, uansett dato."],
    byttetTilDesember: ["Tilbake til den ekte kalenderen. Der datoer faktisk betyr noe."],
    sover: ["zzz …", "zzz … (ikke vekk meg)"],
    vaakner: [
      "Hæ? Jeg sov ikke. Jeg hvilte øynene.",
      "Å. Du er her. Jeg … tenkte bare på ting.",
      "Jeg hørte deg hele tiden. Selvfølgelig."
    ],

    gate: {
      intro: [
        "Her er en gåte. Den er vanskelig. Eller, vi får se hvor vanskelig du synes den er.",
        "Gåte. Skriv svaret under. Jeg dømmer ikke. Jeg observerer."
      ],
      tomt: ["Du må skrive noe. Det er sånn dette fungerer.", "Tomt felt. Dristig valg."],
      feil: [
        "Nei. Men jeg setter pris på innsatsen.",
        "Feil. Her er et hint, siden du virker som du trenger det.",
        "Nesten. Eller ikke i det hele tatt. Vanskelig å si."
      ],
      riktig: [
        "Riktig. Jeg lot som om jeg ikke visste at du ville klare det.",
        "Ja. Det stemmer. Flott.",
        "Riktig. Jeg er ikke imponert. Kanskje litt."
      ],
      visSvar: ["Greit. Her er svaret. Du må skrive det inn selv. Prinsipper."]
    },

    memory: {
      intro: [
        "Memory. Du vet hvordan det funker. Jeg har bare byttet om litt på kortene.",
        "Finn alle parene. Det er ikke en konkurranse. Det er det selvfølgelig."
      ],
      par: ["Et par. Greit.", "Der satt den.", "Du har øyne. Bra."],
      feil: ["Nei.", "Nesten, men ikke helt.", "Det der var ikke likt. Men fin innsats."],
      riktig: [
        "Alle parene på {trekk} trekk. Jeg lot som om jeg ikke telte.",
        "Ferdig. Alle par. Imponerende, på en måte."
      ]
    },

    fang: {
      intro: [
        "Fang {mal} kaker på {tid} sekunder. Ikke ta kullet. Det er en vanlig feil.",
        "Kakeregn. Klikk på kakene. Ikke kullet. Ikke vanskelig, i teorien."
      ],
      kull: [
        "Au. Kull. Du mister {straff} sekunder.",
        "Kull. Det er ikke en kake. Det står i navnet.",
        "Du trykket på kullet. Jeg sier ikke noe. Jeg sier bare det."
      ],
      tapt: [
        "Tiden er ute. {fanget} av {mal}. Jeg kunne sagt noe, men jeg lar det ligge.",
        "Du fikk {fanget} av {mal}. Det er ikke ingenting. Det er bare ikke nok."
      ],
      riktig: [
        "{mal} kaker. Ferdig. Jeg ble sliten av å se på.",
        "Fanget. Alle. Du har et talent. Bruk det på noe nyttig."
      ]
    },

    kode: {
      intro: [
        "Tresifret kode. Les ledetrådene. De er der av en grunn.",
        "Hengelåsen min har en kode. Du får høyere eller lavere. Mer hjelp enn jeg fikk."
      ],
      ugyldig: ["Koden har tre sifre. Tre. Ikke to, ikke fire."],
      forHoyt: ["For høyt.", "Lavere. Mye lavere, kanskje.", "Nei. Prøv et mindre tall."],
      forLavt: ["For lavt.", "Høyere. Du kan gjøre det.", "Nei. Et større tall."],
      tomForForsok: [
        "Ingen forsøk igjen. Låsen smekket igjen. Du kan prøve på nytt, hvis du tør."
      ],
      riktig: [
        "Klikk. Åpen. Jeg må bytte lås.",
        "Riktig kode. Jeg er litt imponert, og litt redd."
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
        dag: 1, type: "gate", tittel: "Gåten du etterlater",
        sporsmal: "Jo flere du tar, desto flere etterlater du bak deg. Hva er det?",
        svar: ["fotspor", "fotsporet", "spor", "sporet", "fotavtrykk", "fotavtrykket"],
        hint: "Du lager dem når du går i nysnø. Nissen setter mange på taket ditt i jula.",
        seier: "Fotspor. Jeg har tusenvis av dem på samvittigheten. Mest i snøen din."
      },
      {
        dag: 2, type: "memory", tittel: "Minnekaos", rader: 3, kolonner: 4,
        seier: "Greit. Hukommelsen din fungerer. Det er mer enn jeg kan si om min."
      },
      {
        dag: 3, type: "fang", tittel: "Julekakeregn",
        mal: 10, tid: 15, fart: 120, intervall: 700, kullAndel: 0.2,
        seier: "Du fanget kaker. Jeg fanget deg i å ha det litt gøy."
      },
      {
        dag: 4, type: "kode", tittel: "Nissens hengelås",
        kode: "358", maksForsok: 10,
        ledetraader: [
          "Sifrene stiger fra venstre mot høyre.",
          "Summen av de tre sifrene er 16.",
          "Det midterste sifferet er et oddetall."
        ],
        seier: "Låsen åpnet seg. Jeg skal klage til leverandøren."
      },
      {
        dag: 5, type: "gate", tittel: "Gåten uten kropp",
        sporsmal: "Jeg snakker uten munn og hører uten ører. Jeg har ingen kropp, men jeg blir levende av lyd. Hva er jeg?",
        svar: ["ekko", "ekkoet", "echo"],
        hint: "Rop ned i en dyp dal eller et stort, tomt rom. Så kommer jeg tilbake.",
        seier: "Ekko. Jeg ropte navnet ditt i en kjeller i flere dager. Svaret kom tilbake hver gang."
      },
      {
        dag: 6, type: "memory", tittel: "Nissens minnespill", rader: 3, kolonner: 4,
        seier: "Imponerende. Nesten. La oss si at det var imponerende."
      },
      {
        dag: 7, type: "fang", tittel: "Fang kakene!",
        mal: 10, tid: 15, fart: 140, intervall: 650, kullAndel: 0.25,
        seier: "Raskt. Ikke rart du har så mye fritid."
      },
      {
        dag: 8, type: "kode", tittel: "Kodeknekkeren",
        kode: "729", maksForsok: 9,
        ledetraader: [
          "Første siffer er et primtall.",
          "Det siste sifferet er det største av de tre.",
          "Summen av sifrene er 18."
        ],
        seier: "Du knakk koden på rekordtid. Jeg later som om jeg ikke er imponert."
      },
      {
        dag: 9, type: "gate", tittel: "Gåten du ødelegger",
        sporsmal: "Jeg er borte i det øyeblikket du sier navnet mitt. Hva er jeg?",
        svar: ["stillhet", "stillheten", "taushet", "tausheten", "stille"],
        hint: "Du vil helst ha meg når du skal sove, og jeg forsvinner når du roper.",
        seier: "Stillhet. Du sa det høyt, og så var den borte. Elegant, på en irriterende måte."
      },
      {
        dag: 10, type: "memory", tittel: "Stort minnespill", rader: 4, kolonner: 4,
        seier: "Åtte par. Jeg begynner å tro at du har jukset."
      },
      {
        dag: 11, type: "fang", tittel: "Kakestorm",
        mal: 10, tid: 15, fart: 160, intervall: 600, kullAndel: 0.28,
        seier: "Kakestorm overlevd. Respekt. Litt."
      },
      {
        dag: 12, type: "kode", tittel: "Gavekoden",
        kode: "416", maksForsok: 8,
        ledetraader: [
          "Summen av de tre sifrene er 11.",
          "Det midterste sifferet er det minste.",
          "Første og siste siffer er begge partall."
        ],
        seier: "Du er jo god i dette. Det er faktisk litt irriterende."
      },
      {
        dag: 13, type: "gate", tittel: "Gåten som snur seg",
        sporsmal: "Hva kan du holde i høyre hånd, men aldri i venstre?",
        svar: ["venstre hånd", "din venstre hånd", "venstrehånd", "venstre hand", "venstre"],
        hint: "Det er en del av kroppen din. Prøv å holde den i seg selv.",
        seier: "Venstre hånd. Jeg prøvde i en time å holde den i seg selv. Det gikk dårlig."
      },
      {
        dag: 14, type: "memory", tittel: "Minnekaos for viderekomne", rader: 4, kolonner: 4,
        seier: "Du ser alt. Skummelt, egentlig."
      },
      {
        dag: 15, type: "fang", tittel: "Kakefest",
        mal: 10, tid: 15, fart: 180, intervall: 560, kullAndel: 0.3,
        seier: "Halvveis. Jeg er så stolt at jeg nesten hadde brydd meg."
      },
      {
        dag: 16, type: "kode", tittel: "Hemmelig nissekode",
        kode: "960", maksForsok: 8,
        ledetraader: [
          "Sifrene synker fra venstre mot høyre.",
          "Tallet kan deles på 10.",
          "Summen av sifrene er 15."
        ],
        seier: "Nissekoden er knekt. Neste gang bruker jeg 123. Ingen vil gjette den."
      },
      {
        dag: 17, type: "gate", tittel: "Gåten på pulten",
        sporsmal: "Jeg har taster, men spiller ingen melodi. Jeg har en mellomromstast, men ingen rom å bo i. Du kan trykke på Enter, men du kommer aldri inn. Hva er jeg?",
        svar: ["tastatur", "tastaturet", "keyboard", "pc-tastatur", "datatastatur"],
        hint: "Du har ett foran deg akkurat nå, eller så bruker du en på skjermen.",
        seier: "Tastatur. Jeg trykket Enter i timevis for å komme inn i stua di. Det virket ikke."
      },
      {
        dag: 18, type: "memory", tittel: "Nissens minnetest", rader: 4, kolonner: 4,
        seier: "Greit nok. Du kan memory. Det er ikke en superkraft, men det er noe."
      },
      {
        dag: 19, type: "fang", tittel: "Kakeregn i fullt kaos",
        mal: 10, tid: 15, fart: 200, intervall: 520, kullAndel: 0.3,
        seier: "Du fanger kaker som om du fikk betalt for det. Gjør du ikke."
      },
      {
        dag: 20, type: "kode", tittel: "Lås nummer fem",
        kode: "682", maksForsok: 7,
        ledetraader: [
          "Alle tre sifrene er partall.",
          "Det midterste sifferet er størst.",
          "Summen av sifrene er 16."
        ],
        seier: "Så flink. Det gjenstår noen få luker, og jeg har fortsatt ikke gitt opp."
      },
      {
        dag: 21, type: "gate", tittel: "Gåten for dem som teller",
        sporsmal: "Jeg finnes to ganger i «moment», én gang i «minutt», men ikke i det hele tatt i «tusen år». Hva er jeg?",
        svar: ["bokstaven M", "m", "bokstav m"],
        hint: "Det er ikke et tall. Tell bokstavene i hvert ord.",
        seier: "Bokstaven M. Og du telte faktisk. Jeg er litt imponert, men det blir hos meg."
      },
      {
        dag: 22, type: "memory", tittel: "Julemaraton-memory", rader: 4, kolonner: 4,
        seier: "To dager igjen. Du kan fortsatt snu."
      },
      {
        dag: 23, type: "fang", tittel: "Lillejulaften-kaos",
        mal: 10, tid: 15, fart: 230, intervall: 480, kullAndel: 0.33,
        seier: "Lillejulaften er reddet. Litt takket være deg. Mest takket være meg."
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
        seier: "God jul. Du løste alle sammen. Jeg er ikke sur. Jeg er … glad på dine vegne. Nesten."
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
