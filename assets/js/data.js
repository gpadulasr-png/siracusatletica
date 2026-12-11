/* =====================================================================
   SIRACUSATLETICA — DATI DEL SITO (unico file da modificare)
   ---------------------------------------------------------------------
   Ogni dato ha uno "stato":
     "confermato"  = verificato su fonte pubblica (es. scheda FIDAL)
     "societa"     = comunicato dalla società, non verificato altrove
     "verificare"  = da controllare prima della pubblicazione
     "mancante"    = dato non disponibile: il sito mostra un segnaposto
   Prima della pubblicazione: verificare i dati e impostare
   settings.showStatusBadges = false per nascondere le etichette.
   ===================================================================== */
window.SITE = {
  settings: {
    showStatusBadges: true,   // false in produzione
    season: "2026-2027",      // stagione sportiva in corso
    showRaces: false          // sezione "Il tabellone" (gare, risultati, Festival): true per mostrarla
  },

  club: {
    name: "A.S.D. Siracusatletica",
    founded: 2012,
    city: "Siracusa",
    fidalCode: { value: "SR248", status: "confermato", source: "https://www.fidal.it/societa/Siracusatletica/SR248" },
    legalAddress: { value: "Via Ticino 8, 96100 Siracusa (SR)", status: "confermato", note: "Indirizzo riportato sulla scheda FIDAL" },
    president: { value: "Salvatore Dell'Aquila", status: "confermato", note: "Presidente secondo la scheda FIDAL" },
    milestones: [
      { year: "2012", text: "Fondazione della società a Siracusa", status: "societa" },
      { year: "2013", text: "Realtà di riferimento dell'atletica siciliana dal 2013", status: "societa" },
      { year: "2023", text: "3ª squadra Under 18 in Italia — 2023", status: "societa" }
    ],
    founders: ["Salvatore Dell'Aquila", "Carmelo Padula", "Santo Burgio", "Luciano Mica", "Carlo Rovella"]
  },

  hero: {
    claim: ["Ogni giro,", "un passo", "avanti."],
    lead: "Dal 2012 accompagniamo bambini, ragazzi e atleti a Siracusa: dai primi passi sulla pista fino alla linea del traguardo.",
    image: null,            // es. "assets/img/hero.jpg" (atleta in gara, orizzontale, min 2000px)
    imageAlt: "Atleta della Siracusatletica in gara sulla pista"
  },

  values: ["Impegno", "Disciplina", "Rispetto reciproco", "Costanza", "Spirito di squadra", "Passione per lo sport"],

  staff: [
    { role: "Presidente", name: "Salvatore Dell'Aquila", status: "confermato" },
    { role: "Direttore tecnico e mezzofondo", name: "Salvatore Dell'Aquila", status: "societa" },
    { role: "Velocità", name: "Pasquale Aparo", status: "societa" },
    { role: "Ostacoli e salti", name: "Sebastiano Ippolito", status: "societa" },
    { role: "Lanci · Area Catania", name: "Dario Nocita", status: "societa" },
    { role: "Lanci e salti · Area Palermo", name: "Leonardo D'Orio e Nino Viola", status: "societa" }
  ],

  /* ---- Statistiche atleti ------------------------------------------
     Fonte: scheda FIDAL, consultata il 01/12/2026.
     Nota: il brief iniziale riportava 120 atleti (83 U / 37 D);
     la scheda FIDAL alla data di consultazione ne riporta 122.          */
  stats: {
    source: "Scheda FIDAL SR248",
    sourceUrl: "https://www.fidal.it/societa/Siracusatletica/SR248",
    checkedOn: "01/12/2026",
    status: "verificare",
    // pending: true = numero in aggiornamento (tesserati 2027): il sito mostra "TBD"
    // e nasconde i grafici. Con i nuovi dati: aggiornare categories e mettere false.
    pending: true,
    pendingLabel: "atleti tesserati 2027 · dato in aggiornamento",
    categories: [
      { name: "Esordienti", ages: "6-11",  m: 32, f: 9,  youth: true },
      { name: "Ragazzi",    ages: "12-13", m: 9,  f: 8,  youth: true },
      { name: "Cadetti",    ages: "14-15", m: 8,  f: 3,  youth: true },
      { name: "Allievi",    ages: "16-17", m: 6,  f: 12, youth: true },
      { name: "Juniores",   ages: "18-19", m: 13, f: 6,  youth: false },
      { name: "Promesse",   ages: "20-22", m: 4,  f: 0,  youth: false },
      { name: "Seniores",   ages: "23-34", m: 5,  f: 1,  youth: false },
      { name: "Master",     ages: "35+",   m: 6,  f: 0,  youth: false }
    ]
  },

  /* ---- Percorso formativo (età incluse) ---------------------------- */
  paths: [
    { id: "baby", name: "Baby e attività motoria di base", from: 4, to: 5, color: "lime",
      text: "Primi approcci al movimento e allo sport, attraverso il gioco.",
      focus: ["Coordinazione", "Gioco", "Movimento", "Capacità motorie di base", "Socializzazione"],
      image: "assets/img/percorso-4-5.webp", imageAlt: "Bambini di 4-5 anni durante un'attività motoria" },
    { id: "avviamento", name: "Avviamento all'atletica", from: 6, to: 11, color: "green",
      text: "Scoperta delle specialità dell'atletica e sviluppo delle capacità motorie.",
      focus: ["Corsa", "Salti", "Lanci", "Coordinazione", "Velocità", "Agilità", "Gioco e apprendimento"],
      image: "assets/img/percorso-6-11.webp", imageAlt: "Bambini di 6-11 anni in pista" },
    { id: "preago", name: "Pre-agonistica", from: 12, to: 17, color: "blue",
      text: "Preparazione e consolidamento delle capacità atletiche, verso le prime competizioni.",
      focus: ["Sviluppo tecnico", "Preparazione atletica", "Resistenza", "Velocità", "Tecnica delle specialità", "Avvicinamento alle competizioni"],
      image: "assets/img/percorso-12-17.webp", imageAlt: "Ragazzi di 12-17 anni durante un allenamento" }
  ],

  /* ---- Corsi e orari ------------------------------------------------
     confirmed: true SOLO quando la società conferma gli orari della
     stagione indicata in "season". Con false il sito mostra gli orari
     come archivio e invita a contattare la segreteria.                  */
  schedule: {
    season: "2026-2027",
    confirmed: true,
    venue: "Campo Scuola Pippo Di Natale",
    // from/to: età. Per Baby, Cuccioli, Eso e Promo sono le fasce usate dalla
    // società nella stagione 2023-2024 (da confermare). null = età da definire.
    // time: "HH:MM-HH:MM", oppure solo "HH:MM" se è noto solo l'inizio.
    courses: [
      { name: "Baby",     from: 4,  to: 5,  days: ["Lun", "Mer"],        time: "16:15-17:15" },
      { name: "Eso",      from: 9,  to: 11, days: ["Lun", "Mer", "Ven"], time: "17:00-18:00" },
      { name: "Cuccioli", from: 6,  to: 8,  days: ["Lun", "Mer", "Ven"], time: "17:30-18:30" },
      { name: "Promo",    from: 12, to: 15, days: ["Lun", "Mer", "Ven"], time: "18:15-19:30" },
      { name: "Gruppo sperimentale MD Sicily School", from: null, to: null, days: ["Lun", "Ven"], time: "18:15" },
      { name: "Gruppo sperimentale MD Sicily School", from: null, to: null, days: ["Mar", "Gio"], time: "17:15" }
    ]
  },

  /* ---- Sedi (nessuna coordinata inventata: link di ricerca Maps) ---- */
  venues: [
    { name: "Campo Scuola Pippo Di Natale", town: "Siracusa", address: "Via A. Murri 4", role: "Sede dei corsi di atletica leggera",
      main: true, status: "societa", mapsQuery: "Campo Scuola Pippo Di Natale Via A. Murri 4 Siracusa", image: null },
    { name: "I.C. Lombardo Radice", town: "Siracusa", address: "Via Archia", role: "Progetto Porte Aperte Sport",
      status: "verificare", mapsQuery: "Istituto Comprensivo Lombardo Radice Via Archia Siracusa" },
    { name: "I.C. Salvatore Quasimodo", town: "Floridia", address: "Viale Vittorio Veneto", role: "Progetto Porte Aperte Sport",
      status: "verificare", mapsQuery: "Istituto Comprensivo Salvatore Quasimodo Viale Vittorio Veneto Floridia" },
    { name: "I.C. G.E. Rizzo", town: "Melilli", address: "Via Matteotti", role: "Progetto Porte Aperte Sport",
      status: "verificare", mapsQuery: "Istituto Comprensivo G.E. Rizzo Via Matteotti Melilli" }
  ],

  /* ---- Mezzofondo ---------------------------------------------------
     practiced: elencare SOLO le distanze effettivamente praticate
     (es. ["800", "1500"]). null = non ancora verificato.               */
  middleDistance: {
    claim: "Il mezzofondo è l'arte di trovare il proprio ritmo.",
    distances: [800, 1500, 3000, 5000],
    practiced: null,
    practicedText: "La società pratica tutte le specialità dell'atletica leggera: indoor, outdoor, cross e corse fuori stadio.",
    status: "societa"
  },

  /* ---- Manifestazioni (fonte: scheda FIDAL, anno non indicato) ----- */
  events: [
    { date: "01/02", year: null, name: "1° Cross MD Sicily School (Campionato provinciale di cross)", level: "Regionale", type: "Cross", place: "Siracusa", status: "confermato" },
    { date: "08/02", year: null, name: "C.d.S. cross giovanile — 2ª prova regionale", level: "Regionale", type: "Cross", place: "Siracusa", status: "confermato" },
    { date: "28/03", year: null, name: "12° Festival del Mezzofondo", level: "Regionale", type: "Pista", place: "Siracusa", status: "confermato", festival: true },
    { date: "11/04", year: null, name: "C.d.S. Ragazzi/e su pista — Finale regionale", level: "Regionale", type: "Pista", place: "Siracusa", status: "confermato" },
    { date: "30/05", year: null, name: "2° Trofeo Sicilia — 2ª tappa Trofeo KIDS Plus", level: "Regionale", type: "Pista", place: "Siracusa", status: "confermato" },
    { date: "26/09", year: null, name: "1° Meeting Prometeo", level: "Regionale", type: "Pista", place: "Siracusa", status: "confermato", cancelled: true },
    { date: "24/10", year: null, name: "C.d.S. e individuale prove multiple Ragazzi/e", level: "Regionale", type: "Pista", place: "Siracusa", status: "confermato" }
  ],
  eventsNote: "Manifestazioni svolte a Siracusa secondo la scheda FIDAL; la fonte non indica l'anno.",

  /* ---- Risultati: aggiungere solo risultati verificati -------------- */
  results: [
    { date: "2023", event: "Classifica nazionale di società", discipline: "—", category: "Under 18", result: "—", position: "3ª", team: true, status: "societa" }
    // { date: "GG/MM/AAAA", event: "...", discipline: "800 m", category: "Allievi", result: "2:01.45", position: "1°", athlete: "Nome Cognome", status: "confermato" }
  ],

  festival: {
    name: "Festival del Mezzofondo",
    editions: [
      { number: 12, date: "28/03", year: null, place: "Siracusa", results: null, status: "confermato" }
    ],
    next: null,        // es. { number: 13, date: "GG/MM/AAAA" } quando confermato
    gallery: []        // es. [{ src: "assets/img/festival-1.jpg", alt: "..." }]
  },

  /* ---- Promozioni: active true solo per iniziative in corso --------- */
  promotions: [
    { title: "Convenzione SB Setec", text: "10% di sconto sulle quote mensili per i dipendenti della SB Setec e le loro famiglie.", active: true, season: "2026-2027" },
    { title: "Porta un amico", text: "Iscrizione gratuita a tutti i tesserati che portano un nuovo iscritto.", active: false, note: "Promozione autunnale storica, non attiva" }
  ],

  /* ---- Contatti ------------------------------------------------------ */
  contacts: {
    secretary: { label: "Segreteria", phone: "392 607 0708", tel: "+393926070708", status: "societa" },
    technical: { label: "Direttore tecnico", name: "Salvatore Dell'Aquila", phone: "339 802 3553", tel: "+393398023553", status: "societa" },
    email: { value: "sr248@fidal.it", status: "societa" },
    pec: { value: "siracusatletica@pec.it", status: "societa" },
    social: []         // aggiungere solo profili ufficiali verificati
  },

  /* ---- I nostri campioni (pagina campioni.html) ---------------------
     national = titoli italiani (medaglia d'oro), regional = primati
     regionali (simbolo "RR"). mark: tempo o misura, es. "1:52.30" o
     "15,20 m" — null finché non comunicato (non viene mostrato).        */
  champions: {
    national: [
      { athlete: "Wilson Marquez",           event: "800 m indoor",     category: "Juniores", year: 2019, mark: null },
      { athlete: "Wilson Marquez",           event: "Cross corto",      category: "Promesse", year: 2021, mark: null },
      { athlete: "Krystian Marcel Sztandera", event: "Lancio del disco", category: "Allievi",  year: 2018, mark: null, note: "Campionati studenteschi" },
      { athlete: "Luca Cavazzuti",           event: "1000 m",           category: "Cadetti",  year: 2022, mark: null }
    ],
    regional: [
      { event: "200 m ostacoli",     athletes: ["Corrado Cugno"], mark: null },
      { event: "1000 m",             athletes: ["Wilson Marquez"], mark: null },
      { event: "1000 m",             athletes: ["Luca Cavazzuti"], mark: null },
      { event: "1200 m siepi",       athletes: ["Viviana Salonia"], mark: null },
      { event: "1200 m siepi",       athletes: ["Luca Cavazzuti"], mark: null },
      { event: "Staffetta 3×1000",   athletes: ["Savarino", "Padula", "Marquez"], mark: null },
      { event: "Staffetta 3×1000",   athletes: ["Laura D'Orio", "Assunta Coletta", "Salonia"], mark: null },
      { event: "Staffetta svedese",  athletes: ["Miriam Miceli", "Giulia Ranieri", "Vanessa Rosa", "Carla Cannata"], mark: null },
      { event: "Esathlon",           athletes: ["Goodluck Osaro"], mark: null },
      { event: "Getto del peso",     athletes: ["Krystian Sztandera"], mark: null },
      { event: "Lancio del disco",   athletes: ["Krystian Sztandera"], mark: null }
    ]
  },

  /* ---- Recensioni (pagina stampa.html) ------------------------------
     examples: true = testi SEGNAPOSTO, mostrati con l'etichetta "Esempio".
     Per pubblicare recensioni reali: sostituire gli items (con consenso
     dell'autore; per i minori, del genitore) e impostare examples: false.
     author: nome come l'autore vuole apparire (es. "Marco R."), role:
     atleta/genitore + gruppo. Niente dati personali oltre a questi.      */
  reviews: {
    examples: true,
    items: [
      { author: "Nome Cognome", role: "Atleta · mezzofondo", text: "Testo di esempio. Qui andrà l'esperienza di un atleta: come si è trovato in squadra, gli allenamenti, le gare." },
      { author: "Nome Cognome", role: "Genitore · gruppo 6-11 anni", text: "Testo di esempio. Qui andrà il racconto di un genitore: l'ambiente, gli istruttori, i progressi del figlio o della figlia." },
      { author: "Nome Cognome", role: "Atleta · pre-agonistica", text: "Testo di esempio. Qui andrà la testimonianza di un ragazzo o una ragazza del gruppo 12-17 anni." },
      { author: "Nome Cognome", role: "Genitore · gruppo 4-5 anni", text: "Testo di esempio. Qui andrà l'esperienza di una famiglia con un bambino ai primi passi nello sport." },
      { author: "Nome Cognome", role: "Atleta master", text: "Testo di esempio. Qui andrà il punto di vista di un atleta adulto che si allena con la società." },
      { author: "Nome Cognome", role: "Ex atleta", text: "Testo di esempio. Qui andrà il ricordo di chi è cresciuto in pista con la Siracusatletica." }
    ]
  },

  /* ---- Dicono di noi (pagina stampa.html) ----------------------------
     Solo articoli reali con link. date: "AAAA-MM-GG" oppure null.
     status "verificare" = titolo/data ricavati dal link, da controllare. */
  press: [
    { source: "SiracusaOggi", date: "2025-09-21", status: "confermato",
      title: "Atletica, nuovo record italiano a Siracusa: è di Cavazzuti-Romico-Osaro-Guerrieri",
      url: "https://www.siracusaoggi.it/atletica-nuovo-record-italiano-a-siracusa-e-di-cavazzuti-romico-osaro-guerrieri/" },
    { source: "Sicilia Running", date: "2023-09-26", status: "confermato",
      title: "Allievi: Siracusatletica seconda nella finale scudetto. Giliberto e 4×400 show",
      url: "https://siciliarunning.it/2023/09/26/allievi-siracusatletica-seconda-nella-finale-scudetto-giliberto-e-4x400-show/" },
    { source: "Sicilia Running", date: "2021-09-13", status: "verificare",
      title: "Campionato regionale individuale Cadetti: tutti i risultati",
      url: "https://siciliarunning.it/2021/09/13/campionato-regionale-individuale-cadetti-e-tutti-i-risultati/" },
    { source: "Sicilia Running", date: "2020-09-14", status: "confermato",
      title: "Campionati Italiani Allievi: Siracusatletica magnifica ottava. A medaglia Miriam Miceli (800) e Ben Chabene (lungo)",
      url: "https://siciliarunning.it/2020/09/14/campionati-italiani-allievi-siracusatletica-magnifica-ottava-a-medaglia-miriam-miceli-800-e-ben-chabene-lungo/" },
    { source: "La Sicilia", date: null, status: "verificare",
      title: "La risposta alla violenza è lo sport: l'esempio della Siracusatletica",
      url: "https://www.lasicilia.it/news/sport/3085295/la-risposta-alla-violenza-e-lo-sport-lesempio-della-siracusatletica.html" },
    { source: "La Sicilia", date: null, status: "verificare",
      title: "Atletica, la Sicilia si tinge d'azzurro con i due talenti siracusani Elisa Valenti e Luca Cavazzuti",
      url: "https://www.lasicilia.it/news/sport/3059807/atletica-la-sicilia-si-tinge-d-azzurro-con-i-due-talenti-siracusani-elisa-valenti-e-luca-cavazzuti.html" },
    { source: "La Sicilia", date: null, status: "verificare",
      title: "Atletica, oggi sprinter in primo piano: Mohamed Soudassi corre a Napoli e a Capo d'Orlando il 2° Trofeo della velocità",
      url: "https://www.lasicilia.it/news/sport/3058261/atletica-oggi-sprinter-in-primo-piano-mohamed-soudassi-corre-a-napoli-e-a-capo-d-orlando-il-2-trofeo-della-velocita.html" },
    { source: "La Sicilia", date: null, status: "verificare",
      title: "Atletica, tricolori Under 20 a Caorle con i talenti siciliani a caccia del pass per i Mondiali",
      url: "https://www.lasicilia.it/news/sport/3054280/atletica-tricolori-under-20-a-caorle-con-i-talenti-siciliani-a-caccia-del-pass-per-i-mondiali.html" },
    { source: "La Sicilia", date: null, status: "verificare",
      title: "Atletica, il siracusano Luca Cavazzuti migliora un record che durava dal 1966",
      url: "https://www.lasicilia.it/news/sport/3027715/atletica-il-siracusano-luca-cavazzuti-migliora-un-record-che-durava-dal-1966.html" },
    { source: "La Sicilia", date: null, status: "verificare",
      title: "Atletica, domenica Siracusa diventa capitale del fondo italiano",
      url: "https://www.lasicilia.it/news/sport/3015532/atletica-domenica-siracusa-diventa-capitale-del-fondo-italiano.html" },
    { source: "La Sicilia", date: null, status: "verificare",
      title: "Atletica, test cross a Siracusa in occasione del tradizionale stage nazionale di fine anno",
      url: "https://www.lasicilia.it/news/sport/3011103/atletica-test-cross-a-siracusa-in-occasione-del-tradizionale-stage-nazionale-di-fine-anno.html" },
    { source: "La Sicilia", date: null, status: "verificare", kind: "Fotogallery",
      title: "Siracusatletica, 10 anni di grandi successi",
      url: "https://www.lasicilia.it/gallery/sport/1694844/siracusatletica-10-anni-di-grandi-successi.html" },
    { source: "La Sicilia", date: null, status: "verificare", kind: "Fotogallery",
      title: "Atletica, la Sicilia del cross ha fatto il pieno",
      url: "https://www.lasicilia.it/gallery/sport/778328/atletica-la-sicilia-del-cross-ha-fatto-il-pieno.html" }
  ]
};
