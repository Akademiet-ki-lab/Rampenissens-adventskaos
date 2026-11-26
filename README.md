# Rampenissens Adventskaos 🎅

<p align="center">
  <img src="assets/forsidebilde.jpg" alt="Rampenissens Adventskaos: kalender med 24 luker og en stue med juletre og rampenissen" width="100%">
</p>

<p align="center">
  <strong><a href="https://akademiet-ki-lab.github.io/Rampenissens-adventskaos/">▶ Spill her: akademiet-ki-lab.github.io/Rampenissens-adventskaos</a></strong>
</p>

En nettleserbasert adventskalender med 24 luker og fire typer minispill: gåte, memory, fang gjenstandene og kodeknekker. Spillet er ren HTML, CSS og vanilla JavaScript, uten byggetrinn, og kan kjøres direkte som en statisk side på GitHub Pages.

## Slik ser det ut

<table>
  <tr>
    <td width="68%" valign="top">
      <img src="assets/minispill.jpg" alt="Memory-spillet i et vindu, med rampenissen som kommenterer" width="100%"><br>
      <sub><b>Minispill i vinduet.</b> Gåte, memory, fang gjenstandene og kodeknekker. Nissen kommenterer med tørr humor og skifter ansiktsuttrykk.</sub>
    </td>
    <td width="32%" valign="top">
      <img src="assets/mobil.jpg" alt="Spillet på mobil med stue, juletre og kalender" width="100%"><br>
      <sub><b>Mobil.</b> Responsivt oppsett, 4 luker per rad.</sub>
    </td>
  </tr>
</table>

## Filer

| Fil          | Innhold                                                              |
| ------------ | -------------------------------------------------------------------- |
| `index.html` | Sidens skall, nisse-malen (SVG), juletreet og vinduene               |
| `style.css`  | Utseende: vinterhimmel, snø, stue, luker, minispill og mobiltilpasning |
| `data.js`    | **Alt innhold du vil redigere**: luker, gåter, koder, replikker og pynt |
| `script.js`  | Spillmotoren: dato, lagring, kalender, tre, lyd og minispill         |
| `assets/`    | Bildene som brukes i denne README-en                                 |

## Slik fungerer det

- **Desember-kalender (24 luker):** i desember er luke 1 til og med dagens dato åpne. Høyere luker er låste, og nissen forteller når de åpner. Utenfor desember er alle luker låste, men nissen svarer med en morsom melding.
- **Test-verksted (10 prøveluker):** alle luker er alltid åpne, uansett dato.
- Fullførte luker får en gullstjerne og gir en ny julepynt på juletreet. Når alle luker er løst, tennes stjernen på toppen.
- Man kan spille tidligere luker så mange ganger man vil.
- Fremgangen lagres i `localStorage`, adskilt for de to kalenderne.
- Knappen «Nullstill fremgang» sletter fremgangen i den kalenderen som er valgt.
- Lyd er av som standard. Knappen øverst slår den på (lydene lages med WebAudio, ingen lydfiler).

### Teste datoen

Legg `?dato=ÅÅÅÅ-MM-DD` på adressen for å late som det er en annen dag:

```
index.html?dato=2026-12-08
```

Da er luke 1–8 åpne. En gul stripe øverst viser at testdato er aktiv, med en lenke tilbake til ekte dato.

## Rampenissen

Nissen er tegnet som SVG i stil med «elf on the shelf», og ansiktet reagerer på det du gjør:

| Uttrykk | Når |
| --- | --- |
| glad, lur, trist, overrasket | vanlige kommentarer |
| jubel (vinker og hopper) | en luke er løst |
| blunk | riktig på første forsøk, eller et nytt tilbehør |
| skeptisk (hevet bryn og sideblikk) | feil svar, ugyldig kode, ingen juks |
| øyerulling | feil svar, kode for høy/lav |
| smerte (grønn i fjeset) | du klikket på kull |
| tunge ut | du tapte |
| sjokk | et minispill åpnes, eller nissen våkner |
| sover («zzz») | ingen aktivitet på ett minutt |

Pupillene følger musepekeren eller fingeren. Uttrykkene er satt i `script.js`; teksten nissen sier står i `data.js`.

### Tilbehør som låses opp

Etter hvert som du løser luker, får nissen solbriller, hodetelefoner, skjerf og gullkjede. Under «Lukene» står det hvor mange luker som gjenstår til neste tilbehør. Du endrer terskler og meldinger i `data.js` under `tilbehor` (egen liste for hver kalender):

```js
{ id: "solbriller", navn: "Solbriller", emoji: "🕶️", krever: 6,
  melding: "Solbriller. Nå ser jeg ut som han som vet hva som skjer." }
```

Gyldige `id`-er er `solbriller`, `hodetelefoner`, `skjerf` og `gullkjede`. Solbrillene tas av i uttrykk der øynene trengs.

## Rediger innholdet (`data.js`)

Hver luke er et objekt i listen `luker.desember` eller `luker.test`.

```js
// Gåte
{ dag: 1, type: "gate", tittel: "Gåten om det hvite",
  sporsmal: "Jeg faller, men blir aldri skadet. Hva er jeg?",
  svar: ["snø", "snøen"],          // alle godkjente svar
  hint: "Det er hvitt og kaldt." } // vises etter første feil

// Memory (12 kort = 3×4, 16 kort = 4×4)
{ dag: 2, type: "memory", tittel: "Minnekaos", rader: 3, kolonner: 4 }

// Fang gjenstandene
{ dag: 3, type: "fang", tittel: "Julekakeregn",
  mal: 10, tid: 15, fart: 120, intervall: 700, kullAndel: 0.2 }

// Kodeknekker
{ dag: 4, type: "kode", tittel: "Nissens hengelås",
  kode: "358", maksForsok: 10,
  ledetraader: ["Sifrene stiger fra venstre mot høyre.", "Summen er 16."] }
```

Tips:

- Gåtesvar sjekkes uten hensyn til store/små bokstaver. «en/ei/et» foran ordet ignoreres, og `æ ø å` kan skrives som `ae o a`. Legg likevel gjerne inn flere varianter.
- Etter tre feil svar kan spilleren trykke «Vis svaret» og så skrive det inn.
- Husk at ledetrådene i kodeknekkeren må stemme med koden. Kodene må ha nøyaktig tre sifre.
- Alle replikker fra nissen ligger under `replikker`. Lister velges tilfeldig. Maler som `{dag}`, `{dato}` og `{mal}` fylles inn automatisk.
- Valgfritt per luke: `intro` (det nissen sier når luken åpnes) og `seier` (det nissen sier når den er løst).
- Åpne nettleserens konsoll (F12) etter at du har redigert. Spillet skriver en advarsel hvis noe i `data.js` ser feil ut, for eksempel feil antall luker eller en ukjent spilltype.

Merk: siden alt er statiske filer, kan gåtesvarene sees i kildekoden for den som ser etter.

## Kjør lokalt

Dobbeltklikk på `index.html`, eller start en enkel server:

```
python3 -m http.server 8000
```

og åpne <http://localhost:8000>.

## Publiser på GitHub Pages

1. Legg filene i roten av repoet på `main`-grenen.
2. Gå til **Settings → Pages**.
3. Velg **Deploy from a branch**, grenen `main` og mappen `/ (root)`.
4. Etter et minutt er siden tilgjengelig på adressen GitHub viser.

For private repoer krever Pages en plan som støtter det (for eksempel GitHub Enterprise).

## Tilgjengelighet

- Fungerer med tastatur: Tab, Enter og Esc (lukker vinduet).
- Respekterer `prefers-reduced-motion` (snø og risting dempes).
- Fangespillet bruker pekerhendelser, så det fungerer med mus og berøring.
- Pupillene som følger pekeren slås av når `prefers-reduced-motion` er på.
