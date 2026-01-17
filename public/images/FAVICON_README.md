# Come cambiare il favicon

Il favicon è l'icona che appare nella scheda del browser accanto al titolo del sito.

## File necessari

Per una copertura completa su tutti i dispositivi, metti questi file nella cartella `public/images/`:

### 1. favicon.png o favicon.ico (principale)
- **favicon.png**: Formato moderno, formato consigliato 32x32px o 16x16px
- **favicon.ico**: Formato classico, più compatibile con vecchi browser, formato 16x16px o 32x32px

**Come crearlo:**
- Puoi convertire il tuo logo in formato PNG o ICO
- Strumenti online: https://favicon.io/ o https://realfavicongenerator.net/
- Dimensione consigliata: 32x32px per PNG, 16x16px per ICO

### 2. apple-touch-icon.png (opzionale ma consigliato)
- Icona per dispositivi Apple (iPhone, iPad)
- Formato: PNG
- Dimensione: 180x180px o 192x192px
- Usata quando qualcuno aggiunge il sito alla schermata home su iOS

## Come sostituire il favicon

1. **Prepara le tue immagini:**
   - Crea o converti il tuo logo in `favicon.png` (32x32px)
   - Opzionale: crea anche `favicon.ico` (16x16px)
   - Opzionale: crea `apple-touch-icon.png` (180x180px)

2. **Sostituisci i file:**
   - Sostituisci `public/images/favicon.png` con il tuo favicon
   - Sostituisci `public/images/favicon.ico` con il tuo favicon (se lo usi)
   - Sostituisci `public/images/apple-touch-icon.png` con la tua icona Apple (se la usi)

3. **Riavvia il server di sviluppo:**
   - Se stai usando `npm run dev`, fermalo e riavvialo
   - Oppure fai un hard refresh nel browser (Ctrl+F5 o Cmd+Shift+R)

## Formati supportati

- **PNG** (consigliato): Migliore qualità, supportato da tutti i browser moderni
- **ICO**: Più compatibile, funziona anche con browser vecchi
- **SVG**: Molto moderno ma non supportato ovunque

Il file `index.html` è già configurato per cercare questi file automaticamente.

## Note

- Se usi solo `favicon.png`, il browser lo userà automaticamente
- Se aggiungi anche `favicon.ico`, i browser vecchi useranno quello
- `apple-touch-icon.png` migliora l'esperienza su dispositivi Apple

## Strumenti utili

- **Favicon Generator**: https://favicon.io/
- **Real Favicon Generator**: https://realfavicongenerator.net/
- **Convertitore ICO**: https://convertio.co/png-ico/
