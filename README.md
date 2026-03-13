# 🕐 Lär dig Klockan!

En interaktiv webbapplikation för att lära sig läsa analog klocka. Perfekt för barn och nybörjare som vill öva på att förstå tid.

## ✨ Funktioner

### 🎮 Öva fritt-läge
- Interaktiv analog klocka med animerade visare (smooth övergångar)
- Justera tiden med sliders för timmar (0-23) och minuter (0-59)
- Se tiden både i digitalformat (HH:MM) och ord (t.ex. "Klockan är tolv")
- Visuell indikation av dagtid: "på natten", "på morgonen", "på förmiddagen", "på eftermiddagen", "på kvällen"
- Realtidsuppdatering när du ändrar tiden
- Börja med aktuell tid när du laddar sidan

### ❓ Quiz-läge
- Slumpmässigt genererade klocktider
- Flervalsalternativ (4 möjliga svar) som **växlar mellan format**:
  - **Udda frågor (1, 3, 5...)**: Svarsalternativ i klockslag (HH:MM)
  - **Jämna frågor (2, 4, 6...)**: Svarsalternativ i textformat (t.ex. "Fem över två", "Halv tre")
- Omedelbar feedback på rätt/fel svar med visuell markering:
  - ✅ Rätt svar markeras i grönt
  - ❌ Fel svar markeras i rött
- Poängräkning (`⭐ Poäng`) och räknare för totalt antal frågor (`🎯 Frågor`)
- Träning på vanliga tidsuttryck i helt svenska
- Animerade visare för smooth övergångar

## 🔧 Teknisk implementering

### Arkitektur
- **HTML5** - Semantisk layout
- **CSS3** - Separat stylesheets (styles.css) med responsiv design
- **JavaScript** - Trigonometrisk matematik för klockkonstruktion

### Trigonometrisk beräkning
Projektets klocka använder riktig trigonometri för:
- Placering av timsiffror runt urtavlan med `Math.cos()` och `Math.sin()`
- Beräkning av visarnas längd och position baserat på klockans radie
- Rotationsvinklar för tim- och minutvisare

```javascript
// Exempel på trigonometrisk beräkning för timsiffrorna
const angleRad = (hour / 12) * 2 * Math.PI - Math.PI / 2;
const labelRadius = radius * 0.88;
const x = centerX + labelRadius * Math.cos(angleRad);
const y = centerY + labelRadius * Math.sin(angleRad);
```

## 📁 Filstruktur

```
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
