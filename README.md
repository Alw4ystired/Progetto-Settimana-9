# 🎬 Progetto settimana 9 - Netflix Clone

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4.1-646CFF?logo=vite&logoColor=white)
![React Bootstrap](https://img.shields.io/badge/React%20Bootstrap-2.10.10-41E0FD?logo=reactbootstrap&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?logo=bootstrap&logoColor=white)
![React Icons](https://img.shields.io/badge/React%20Icons-5.7.0-E91E63?logo=react&logoColor=white)
![OMDb](https://img.shields.io/badge/OMDb-API-F5C518)
![Strive](https://img.shields.io/badge/Strive-Comments%20API-E50914)

**Netflix clone in React**: un'interfaccia ispirata a Netflix che mostra gallerie di film prese dall'API di **OMDb**, con ricerca globale, scheda dettagli del film, recensioni sull'API di **Strive School** e una lista personale di preferiti salvata nel browser.

Progetto settimanale del modulo React (Settimana 9) del corso AI Full-Stack Developer FS0326 di Epicode.

---

## 📸 Screenshots

### 🏠 Homepage

<p align="center">
  <img src="img/homepage.png" alt="Homepage con le gallerie delle saghe" width="100%">
</p>

### 🎠 Carosello per sezioni (hover sulla parte destra della prima locandina)

<p align="center">
  <img src="img/carosello.png" alt="Carosello di una sezione con hover sulla prima locandina" width="100%">
</p>

### 💖 My List

<p align="center">
  <img src="img/my%20list.png" alt="Pagina My List con i film salvati" width="100%">
</p>

### 🔍 Ricerca

<p align="center">
  <img src="img/ricerca.png" alt="Risultati della ricerca sopra le gallerie" width="100%">
</p>

### 💬 Modale per recensioni e commenti

<p align="center">
  <img src="img/modale.png" alt="Modale con dettagli del film e recensioni" width="100%">
</p>

---

## 📑 Indice

- [Tecnologie](#-tecnologie)
- [Avvio del progetto](#-avvio-del-progetto)
- [Funzionalità richieste dalla consegna](#-funzionalità-richieste-dalla-consegna)
- [Funzionalità extra](#-funzionalità-extra)
- [Struttura del progetto](#-struttura-del-progetto)
- [Note tecniche](#-note-tecniche)
- [Autore](#-autore)

---

## 🧰 Tecnologie

| Strumento | Uso |
|---|---|
| **React 19** | Interfaccia a componenti (componenti a classe con `state` e `setState`) |
| **Vite 8** | Server di sviluppo e build |
| **React Bootstrap / Bootstrap 5.3** | Layout a griglia, Navbar, Carousel, Modal, Form, Alert, Spinner (tema scuro con `data-bs-theme="dark"`) |
| **react-icons** | Icone di navbar, footer, griglia, voto e preferiti |
| **OMDb API** | Ricerca dei film e dettagli del singolo film |
| **Strive School API** | Lettura, aggiunta ed eliminazione delle recensioni |
| **localStorage** | Salvataggio della lista "My List" nel browser |
| **oxlint** | Linter |

---

## 🚀 Avvio del progetto

1. **Installa le dipendenze**
   ```bash
   npm install
   ```

2. **Crea il file `.env`** nella cartella principale del progetto (accanto a `package.json`) con il token personale della piattaforma Epicode:
   ```
   VITE_API_TOKEN=il_tuo_token
   ```
   Il file `.env` è escluso da Git tramite `.gitignore`, quindi il token non viene pubblicato. Dopo ogni modifica al `.env` va riavviato il server di sviluppo.

3. **Avvia il server di sviluppo**
   ```bash
   npm run dev
   ```
   L'app è disponibile su `http://localhost:5173`.

Altri comandi:

| Comando | Cosa fa |
|---|---|
| `npm run build` | Crea la versione ottimizzata nella cartella `dist` |
| `npm run preview` | Serve in locale la build, per controllarla prima di pubblicarla |
| `npm run lint` | Controlla il codice con oxlint |

---

## ✅ Funzionalità richieste dalla consegna

### 🖥️ Interfaccia

**Navbar**
- Logo Netflix e link di navigazione (Home, TV Shows, Movies, Recently Added, My List) con animazione all'hover: il link si illumina e si ingrandisce leggermente.
- Icone KIDS, notifiche e account con la stessa animazione all'hover (decorative).
- **Barra di ricerca funzionante** (vedi [Ricerca](#-ricerca)).
- Menu a hamburger sugli schermi piccoli.

**Intestazione della pagina**
- Titolo della pagina, menu a tendina "Genres" e icone di vista a griglia grande/piccola (solo grafici).

**Contenuto**
- **Gallerie di locandine funzionanti**, una per ogni saga.
- **Effetto hover sulle locandine**: ingrandimento, aumento della luminosità e comparsa di titolo e anno su una sfumatura scura.

**Footer**
- 4 icone social e una serie di link finti, con cambio di colore all'hover (senza animazione).
- Bottone "Service Code" finto con hover.
- Copyright.

### 🎞️ Gallerie

- **Quattro gallerie**, ognuna con la propria fetch su OMDb: **Harry Potter**, **Avengers**, **Star Wars** e **Saw**.
- Ogni galleria mostra solo i film della saga: vengono scartati i risultati che contengono la parola cercata ma non c'entrano (es. *I Saw the Devil* nella riga di Saw) e i film senza locandina.

### 🔍 Ricerca

- Ricerca globale per titolo su OMDb, avviabile con **Invio** o con il bottone **Search**.
- I risultati compaiono in una galleria dedicata sopra le saghe.
- Per cancellare la ricerca e tornare alle sole gallerie:
  - **X dentro il campo di ricerca**: compare appena c'è del testo, svuota il campo e toglie i risultati;
  - **Invio con il campo vuoto**: toglie i risultati.

### 💬 Recensioni

- Cliccando su una locandina si apre una **modale** con le recensioni del film.
- Si possono **leggere**, **aggiungere** (testo e voto da 1 a 5) ed **eliminare** le recensioni.
- La lista si aggiorna subito dopo ogni aggiunta o eliminazione, senza ricaricare la pagina.
- Messaggi di conferma ed errore (per esempio token scaduto o tentativo di eliminare la recensione di un altro utente).

### 📱 Responsive

Le gallerie si adattano alla larghezza dello schermo con un numero diverso di locandine per riga:

| Schermo | Larghezza | Locandine per riga |
|---|---|---|
| Telefono | < 576px | 2 |
| Telefono grande | 576 – 767px | 3 |
| Tablet | 768 – 991px | 4 |
| Desktop piccolo | 992 – 1199px | 5 |
| Desktop grande | ≥ 1200px | 6 |

### ⏳ Loader e gestione degli errori nella pagina principale

- Ogni galleria mostra uno **spinner** durante il caricamento.
- Gli errori di rete o dell'API vengono mostrati in un **Alert** al posto della galleria.
- Si gestisce il caso in cui OMDb risponde con status 200 ma senza risultati (vedi [Note tecniche](#-note-tecniche)).

---

## ✨ Funzionalità extra

### 🎠 Carosello responsive
- Quando una galleria ha più film di quanti ne stiano in una riga, diventa un **carosello** con frecce, con slide da 2, 3, 4, 5 o 6 locandine in base allo schermo.
- Le slide vengono generate dai dati, quindi non ci sono mai slide vuote; se i film stanno in una sola riga, il carosello non compare.
- Frecce trasparenti: di base si vede solo la freccia nera; all'hover compare una fascia scura semitrasparente e la freccia diventa bianca.

### 🎬 Scheda dettagli del film
Nella modale, sopra le recensioni, vengono mostrati i dettagli del film con una seconda chiamata a OMDb (per `imdbID`):
- locandina con un **glow** chiaro animato, come se fosse illuminata dal basso;
- anno, durata e classificazione;
- voto IMDb;
- generi;
- trama;
- regista e cast.

I dati mancanti (che OMDb indica con `"N/A"`) vengono nascosti. Dettagli e recensioni hanno caricamento ed errori separati: se una delle due chiamate fallisce, l'altra parte resta utilizzabile.

### 💖 My List
- **Cuore in alto a destra** di ogni locandina: ♡ vuoto per aggiungere il film alla lista, ♥ rosso quando il film è già presente.
- Bottone **My List / In My List** nella modale, collegato allo stesso stato del cuore.
- La pagina **My List** si apre dal link in navbar, senza una seconda pagina HTML: cambia solo il contenuto renderizzato. Il link attivo e il titolo della pagina si aggiornano.
- I film salvati sono mostrati in griglia; se la lista è vuota compare un messaggio che spiega come aggiungerne.
- La lista viene salvata nel **localStorage**, quindi resta anche dopo aver ricaricato la pagina.

È inoltre presente un piccolo bug che verrà sistemato, non è possibile mettere tra i preferiti l'ultima locandina sulla destra, perché passandoci sopra con il mouse il bottone va in conflitto con l'hover del carosello, non permettendo di cliccarlo il più delle volte.

### 🔤 Ricerca tollerante agli errori

OMDb non corregge gli errori di battitura: basta una lettera sbagliata (`harry poter`) per ottenere "Movie not found!". Per questo la ricerca, quando non trova niente, fa da sola un **secondo tentativo con la parola più lunga** del testo, che di solito è la più importante del titolo e ha più probabilità di essere scritta giusta.

**1. La parola più lunga del testo**

```js
// "harry poter" → "harry", "hary potter" → "potter"
// A parità di lunghezza vince la prima parola.
const parolaPiuLunga = (testo) => {
  let piuLunga = ''
  for (const parola of testo.split(' ')) {
    if (parola.length > piuLunga.length) piuLunga = parola
  }
  return piuLunga
}
```

**2. Una ricerca su OMDb che distingue "nessun risultato" da "errore"**

OMDb risponde con status 200 anche quando non trova niente, quindi l'esito va letto dentro il JSON. "Movie not found!" diventa un array vuoto (un risultato normale da gestire), mentre gli altri problemi restano errori.

```js
const cercaSuOmdb = async (testo) => {
  const response = await fetch(OMDB_URL + encodeURIComponent(testo))
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const dati = await response.json()
  if (dati.Response === 'False') {
    if (dati.Error === 'Movie not found!') return []
    throw new Error(dati.Error)
  }
  return dati.Search.filter((film) => film.Poster !== 'N/A')
}
```

**3. Il secondo tentativo e gli avvisi per l'utente**

```js
let films = await cercaSuOmdb(query)
let avviso = null

if (films.length === 0) {
  const parola = parolaPiuLunga(query)
  // se il testo era una parola sola, riprovare sarebbe la stessa richiesta
  if (parola !== query) {
    films = await cercaSuOmdb(parola)
    if (films.length > 0) {
      avviso = `No results for "${query}". Showing results for "${parola}".`
    }
  }
}

if (films.length === 0) {
  avviso = `No results for "${query}": check your spelling.`
}

this.setState({ films, avviso })
```

| Cerchi | Cosa succede |
|---|---|
| `matrix` | Risultati normali, nessun avviso |
| `harry poter` | Mostra i film di "harry" con l'avviso *Showing results for "harry"* |
| `hary poter` | Nessuna parola è giusta: avviso *check your spelling* |

Il secondo tentativo vale solo per la ricerca: le gallerie delle saghe usano titoli già corretti. Gli avvisi sono separati dagli errori: un **Alert grigio** per gli avvisi, un **Alert giallo** solo per i problemi veri (rete, server, chiave).

### 🎨 Dettagli grafici
- Tema scuro in stile Netflix.
- Logo, link e icone della navbar animati all'hover.
- Locandine tutte con le stesse proporzioni (2:3), anche quando le immagini originali hanno misure diverse.

---

## 📁 Struttura del progetto

```
src/
├── main.jsx              # punto di ingresso: CSS di Bootstrap, index.css, monta <App />
├── App.jsx               # stato principale: ricerca, My List (localStorage), pagina attiva
├── config.js             # URL di OMDb e Strive School, token e header di autenticazione
├── index.css             # stili personalizzati (navbar, locandine, carosello, modale, cuore)
└── components/
    ├── MyNavbar.jsx      # navbar con link, ricerca controllata e X per cancellare
    ├── PageHeader.jsx    # titolo della pagina, menu Genres e icone griglia
    ├── RigaFilm.jsx      # componente MovieRow: fetch, filtri, carosello responsive, cuore
    ├── CommentArea.jsx   # modale: dettagli del film, My List e recensioni (GET, POST, DELETE)
    └── MyFooter.jsx      # footer con social, link e bottone Service Code
```

**Flusso dei dati**
- `App` tiene nello state la ricerca, la lista dei preferiti e la pagina attiva, e passa a ogni galleria la lista e la funzione per modificarla.
- Ogni galleria (`MovieRow`) fa la propria fetch in `componentDidMount` e gestisce i suoi stati di caricamento, errore e avviso.
- Al click su una locandina, la galleria apre la modale (`CommentArea`), che carica dettagli e recensioni del film.

---

## 📝 Note tecniche

- **OMDb risponde 200 anche quando non trova nulla**, quindi `response.ok` non basta: si controlla anche `data.Response === "False"` e si legge il messaggio in `data.Error`. "Movie not found!" viene trattato come risultato vuoto, gli altri messaggi come errori.
- **Nuova ricerca = nuova fetch**: la galleria dei risultati riceve come `key` il testo cercato. Quando il testo cambia, React la rimonta e `componentDidMount` rifà la richiesta.
- **Lo state non viene mai modificato direttamente**: per aggiungere ed eliminare si creano sempre array nuovi (spread operator e `filter`).
- **Carosello responsive**: per ogni fascia di schermo esiste una versione del carosello, mostrata solo a quella larghezza con le classi `d-*-none` / `d-*-block` di Bootstrap.
- **Configurazione**: in `src/config.js` ci sono gli URL delle API e la funzione `authHeaders()`; il token di Strive School viene letto dal file `.env` con `import.meta.env.VITE_API_TOKEN`.

---

## 👤 Autore

Scritto da Alessandro Lainà.