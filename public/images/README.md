# Cartella Immagini

In questa cartella vanno inserite tutte le immagini del sito.

## Favicon e Icone

- **favicon.png** - Favicon principale (32x32px o 16x16px) - Vedi FAVICON_README.md per dettagli
- **favicon.ico** - Favicon classico per browser vecchi (16x16px o 32x32px) - Opzionale
- **apple-touch-icon.png** - Icona per dispositivi Apple (180x180px o 192x192px) - Opzionale ma consigliato
- **og-image.jpg** - Immagine per condivisione social (1200x630px) - Per Facebook, Twitter, WhatsApp

## File Richiesti

### Logo
- **logo.png** - Logo principale per l'header (trasparente o con sfondo chiaro)
- **logo-white.png** - Logo per il footer (bianco o con sfondo scuro)

### Hero e Background
- **hero-bg.jpg** - Immagine di sfondo per la sezione Hero (1920x1080 o superiore)

### Chi Siamo
- **chi-siamo-1.jpg** - Prima immagine nella sezione Chi Siamo
- **chi-siamo-2.jpg** - Seconda immagine nella sezione Chi Siamo
- **chi-siamo-3.jpg** - Terza immagine nella sezione Chi Siamo
- **chi-siamo-4.jpg** - Quarta immagine nella sezione Chi Siamo

### Galleria
- **gallery-1.jpg** - Prima immagine della galleria
- **gallery-2.jpg** - Seconda immagine della galleria
- **gallery-3.jpg** - Terza immagine della galleria
- **gallery-4.jpg** - Quarta immagine della galleria
- **gallery-5.jpg** - Quinta immagine della galleria
- **gallery-6.jpg** - Sesta immagine della galleria

### Contatti
- **contact-hero.jpg** - Immagine di sfondo per la pagina Contatti (1920x1080 o superiore)

### Social Media
- **og-image.jpg** - Immagine per condivisione su social media (1200x630px) - Appare quando qualcuno condivide il link su Facebook, Twitter, WhatsApp, ecc.

## Come Sostituire le Immagini

1. Sostituisci i file con le tue immagini mantenendo lo stesso nome
2. Assicurati che le immagini siano ottimizzate per il web (formato JPG o PNG)
3. Le dimensioni consigliate sono:
   - Hero/Background: 1920x1080px o superiore
   - Gallery: minimo 800x600px
   - Chi Siamo: minimo 600x400px
   - Logo: proporzionato, altezza consigliata 40-80px

## Come Cambiare il Logo

### Header (logo.png)
Il logo nell'header si trova in `src/components/Header.tsx`. Se il file `logo.png` non esiste, viene mostrato il testo "Terra Tefra".

Per cambiare il logo:
1. Sostituisci il file `/public/images/logo.png` con il tuo logo
2. Oppure modifica il path nell'header se vuoi usare un nome diverso

### Footer (logo-white.png)
Il logo nel footer si trova in `src/components/Footer.tsx`. Se il file `logo-white.png` non esiste, viene mostrato il testo "Terra Tefra".

Per cambiare il logo:
1. Sostituisci il file `/public/images/logo-white.png` con il tuo logo bianco
2. Assicurati che il logo sia visibile su sfondo scuro (#2C3E50)

## Note

- Tutte le immagini devono essere nella cartella `public/images/`
- I percorsi delle immagini sono relativi alla root del sito (es. `/images/logo.png`)
- Se un'immagine non viene trovata, il browser mostrerà un'icona rotta
