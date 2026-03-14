# 🕐 Lär dig Klockan!

En interaktiv webbapplikation för att lära sig läsa analog klocka. Perfekt för barn och nybörjare som vill öva på att förstå tid.

## ✨ Nya Funktioner (v2.0)

### 🎯 Quiz med Namn & Tidmätning
- **Namregistrering**: Ange ditt namn när du startar quizen
- **Tidmätning**: Automatisk tidmätning från start till avslut
- **Resultatval**: Välj när du vill avsluta quizen
- **Resultatspårning**: Alla resultat sparas i databasen

### 📊 Topplista
- Se de bästa resultaten sorterade efter procent och tid
- Jämför dina resultat med andra
- Motiverande feedback och statistik

### 💾 Databaskoppling
- Express.js backend med SQLite
- Automatisk sparning av alla quizresultat
- Lagrar: namn, poäng, total frågor, tid, procent och tidsstämpel

## 🚀 Snabbstart

### 1. Installera dependencies
```bash
npm install
```

### 2. Starta servern
```bash
npm start
```

Servern startar på `http://localhost:3000`

### 3. Öppna applikationen
Öppna `index.html` i webbläsaren eller besök `http://localhost:3000/index.html`

## 📁 Filstruktur

```
klocka/
├── index.html          # Huvudfil med HTML, CSS och JavaScript
├── styles.css          # Stilar (inkluderad i index.html)
├── server.js           # Express.js backend
├── package.json        # Node.js dependencies
├── quiz_results.db     # SQLite databas (skapas automatiskt)
└── README.md          # Denna fil
```

## 🎮 Användarguide

### Öva fritt-läge
- Använd sliders för att justera timmar och minuter
- Se tiden både i digitalformat och ord
- Perfekt för att förstå hur klockan fungerar

### Quiz-läge
1. **Starta**: Klicka på "❓ Quiz"-fliken
2. **Namn**: Ange ditt namn i modalen
3. **Svara**: Välj rätt svar på 4 alternativ
4. **Feedback**: Se omedelbar respons (rätt/fel)
5. **Avsluta**: Klicka på "Avsluta Quiz ⏹️" när du är klar
6. **Se Topplistan**: Visa och jämför dina resultat

## 🔧 API-endpoints

### POST /api/save-result
Sparar ett quizresultat
```json
{
  "name": "Din Namn",
  "score": 8,
  "totalQuestions": 10,
  "timeSeconds": 120
}
```

### GET /api/results
Hämtar alla sparade resultat

### GET /api/leaderboard
Hämtar topplistan (top 10)

## 📊 Databaskonstruktion

Tabell: `quiz_results`
```sql
CREATE TABLE quiz_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  time_seconds INTEGER NOT NULL,
  percentage REAL NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## ✨Originals Funktioner

### 🎮 Öva fritt-läge
- Interaktiv analog klocka med animerade visare
- Justera tiden med sliders för timmar (0-23) och minuter (0-59)
- Se tiden både i digitalformat (HH:MM) och ord
- Visuell indikation av dagtid
- Realtidsuppdatering

### ❓ Quiz-läge
- Slumpmässigt genererade klocktider
- Flervalsalternativ (4 möjliga svar)
- Alternativet växlar mellan format:
  - **Udda frågor**: Svarsalternativ i klockslag (HH:MM)
  - **Jämna frågor**: Svarsalternativ i textformat
- Omedelbar feedback med visuell markering
- Poängräkning och frågeräknare
- Träning på svenska tidsuttryck

## 🔧 Teknisk implementering

### Arkitektur
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Databas**: SQLite3
- **API-kommunikation**: REST API med fetch

### Trigonometrisk beräkning
Urtavlan använder riktig trigonometri:
- Placering av timsiffror med `Math.cos()` och `Math.sin()`
- Beräkning av visarnas längd baserat på klockans radie
- Rotationsvinklar för tim- och minutvisare

## 🛠️ Felsökning

### Servern startar inte
1. Kontrollera att port 3000 är tillgänglig
2. Se till att Node.js är installerat (`node --version`)
3. Kontrollera npm packages: `npm install`

### Resultaten sparas inte
1. Kontrollera att servern körs (`npm start`)
2. Se till att `quiz_results.db` kan skapas i projektmappen
3. Kontrollera webbläsarens konsol (F12) för felmeddelanden

### Topplistan laddas inte
1. Kontrollera nätverksanslutning mellan frontend och backend
2. Se till att servern körs på port 3000
3. Kontrollera CORS-inställningar (aktiverade i server.js)

## 📝 Licens

MIT

## 👥 Bidrag

Förslag och förbättringar är välkomna!
klocka/
├── index.html        # Huvudsida med HTML-struktur och JavaScript
├── styles.css        # All CSS-styling
└── README.md         # Denna fil
```

## 🚀 Hur man använder

1. Öppna `index.html` i en webbläsare
2. Välj mellan två lägen:
   - **Öva fritt**: Dra på slidrarna för att sätta klockan till vilken tid du vill
   - **Quiz**: Gissa vad klockan visar baserat på visarnas position

## 🎓 Svenska tidsuttryck

Appen stöder dessa svenska tidsuttryck:
- Klockan är 12 (helt timme)
- Fem/tio/tjugo över 12
- Kvart över 12
- Halv 1 (30 minuter)
- Fem över halv 1 (35 minuter)
- Tjugo i 1 (40 minuter)
- Kvart i 1 (45 minuter)
- Tio i 1 / Fem i 1

## 🎨 Design

- Färgschema: Lila (#6a0dad), Röd (#e74c3c) och vita element
- Större analog klocka (420px) för bättre läsbarhet
- Enkla och tydliga kontroller
- Responsiv layout som fungerar på olika skärmstorlekar

## 💡 Tips för lärande

1. Börja med **Öva fritt** för att förstå hur visarna rör sig
2. Fokusera på timvisaren först - den är kortare och rör sig långsammare
3. Lägg märke till hur minutvisaren går runt snabbare
4. Använd **Quiz** för att testa dig själv och mäta framsteg
5. Observera hur quiz-läget byter mellan två format:
   - Första frågan: Svarsalternativ som klockslag (HH:MM)
   - Andra frågan: Svarsalternativ som text ("Fem över två")
   - Detta tränar både att läsa klocka och att förstå svenska tidsuttryck

## 📝 Framtida förbättringar

- [x] 24-timmarssystem implementerat
- [x] Quiz-läge med växlande svarsformat
- [ ] Utmaning-läge med tidsgräns
- [ ] Sparade poäng i lokal lagring (localStorage)
- [ ] Flera språk
- [ ] Sekund-visare
- [ ] Tillgänglighetsförbättringar (ARIA-labels)

## 📄 Licens

Fritt att använda för utbildningsändamål.
