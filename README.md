# Sito A.S.D. Siracusatletica

Sito statico (HTML + CSS + JavaScript, nessuna dipendenza né build). Si pubblica così com'è su Vercel, Netlify o qualsiasi hosting.

## Struttura

```
index.html              struttura delle sezioni (SEO, testi fissi)
assets/js/data.js       TUTTI i dati aggiornabili  ← unico file da modificare
assets/js/app.js        rendering e animazioni
assets/css/style.css    stile
assets/fonts/           Archivo (font self-hosted, licenza OFL: niente Google Fonts → nessun problema GDPR)
assets/img/             foto (da inserire)
```

## Aggiornare i contenuti

Aprire `assets/js/data.js` e modificare i valori. Ogni dato ha uno `status`:

| Stato | Significato |
|---|---|
| `confermato` | verificato su fonte pubblica (scheda FIDAL) |
| `societa` | comunicato dalla società |
| `verificare` | da controllare prima della pubblicazione |
| `mancante` | non disponibile, il sito mostra un segnaposto |

Prima di andare online: impostare `settings.showStatusBadges: false`.

- **Nuova stagione:** aggiornare `schedule.season`, `schedule.courses`, poi `schedule.confirmed: true`.
- **Statistiche:** aggiornare `stats.categories` (uomini/donne per categoria) e `stats.checkedOn`. Totali e percentuali si calcolano da soli.
- **Risultati:** aggiungere righe in `results` (solo risultati verificati).
- **Festival:** aggiungere edizioni in `festival.editions`, foto in `festival.gallery`, prossima edizione in `festival.next`.
- **Promozioni:** `active: true` per mostrarle; la sezione compare solo se c'è almeno una promozione attiva.
- **Dicono di noi:** pagina `stampa.html`, articoli in `press` dentro `data.js` (testata, data, titolo, link).
- **Foto:** salvare in `assets/img/` (JPG/WebP, lato lungo ≤ 2000 px) e indicare il percorso nei campi `image` (hero, percorsi, sedi).

## Stato dei dati (al 01/12/2026)

| Dato | Stato | Nota |
|---|---|---|
| Fondazione 2012 | società | |
| Riferimento atletica siciliana dal 2013 | società | |
| 3ª squadra Under 18 in Italia — 2023 | società | manca la denominazione esatta della classifica |
| Atleti: 122 (83 U / 39 D) | verificare | scheda FIDAL consultata il 01/12/2026; il brief riportava 120 (83/37) |
| Distribuzione per categoria | verificare | da scheda FIDAL; Esordienti e Master raggruppati dai codici categoria |
| Presidente Salvatore Dell'Aquila, Via Ticino 8, codice SR248 | confermato | scheda FIDAL |
| Direttore tecnico Salvatore Dell'Aquila | società | |
| Allenatori | mancante | |
| Orari corsi | verificare | stagione 2023-2024, mostrati come riferimento storico |
| Campo Scuola Pippo Di Natale | società | indirizzo mancante; link Maps per nome |
| Sedi Porte Aperte Sport (Siracusa, Floridia, Melilli) | verificare | denominazioni e validità della collaborazione |
| Specialità del mezzofondo praticate | verificare | `middleDistance.practiced` |
| Manifestazioni a Siracusa | confermato | scheda FIDAL, anno non indicato in fonte |
| 12° Festival del Mezzofondo (28/03) | confermato | anno non indicato; risultati mancanti |
| Email | verificare | ricevuto "sr248@fidalit", FIDAL riporta "SR248fidal.it": NON pubblicata |
| Telefoni segreteria e DT | società | |
| Promozione "porta un amico" | storica | `active: false` |
| Foto | parziale | percorsi 4-5, 6-11, 12-17 inserite; hero, sedi, festival mancanti |

## Pubblicazione su Vercel

Nuovo progetto → import della cartella/repository → Framework preset "Other" → nessun comando di build. Oppure `npx vercel` dalla cartella.
