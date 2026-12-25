import { defaultLocale } from './config';

// Short interface texts. The texts of the playable round are the app's own (Localizable.xcstrings).
const ui = {
  en: {
    round: { total: 'Your points after three rounds', seeTotal: 'See your total' },
    skip: 'Skip to content', menu: 'Main menu', language: 'Language', home: 'GuessWhen home',
    nav: { play: 'Try a round', how: 'How to play', daily: 'Daily 10', support: 'Support', privacy: 'Privacy' },
    badge: { soon: 'Coming soon to', devices: 'iPhone and iPad', download: 'Download on the' },
    faqTitle: 'Questions and answers', allQuestions: 'See all questions',
    rights: '© {year} 12F ApS',
    notFound: { title: 'This page is not in our timeline', text: 'The link is old, or the address has an error.', action: 'Go to the front page' },
    game: {
      title: 'Try a round', hint: 'Hint {n}', hidden: 'Hint {n}, hidden', showHint: 'Show hint {n} of 3', cost: '−250 points',
      upTo: 'Up to {points} points', yourYear: 'Your year', earlier: 'One year earlier', later: 'One year later', lock: 'Lock {year}',
      correctYear: 'The correct year', exact: 'Exact guess', yearOff: '1 year off', yearsOff: '{n} years off', guessed: 'You guessed {year}',
      points: '{points} points', next: 'Next round', again: 'Play again',
      end: 'That was the last round here. The app has hundreds more.',
    },
  },
  es: {
    round: { total: 'Tus puntos tras tres rondas', seeTotal: 'Ver tu total' },
    skip: 'Ir al contenido', menu: 'Menú principal', language: 'Idioma', home: 'Inicio de GuessWhen',
    nav: { play: 'Prueba una ronda', how: 'Cómo se juega', daily: 'Daily 10', support: 'Ayuda', privacy: 'Privacidad' },
    badge: { soon: 'Muy pronto en', devices: 'iPhone y iPad', download: 'Consíguelo en el' },
    faqTitle: 'Preguntas y respuestas', allQuestions: 'Ver todas las preguntas',
    rights: '© {year} 12F ApS',
    notFound: { title: 'Esta página no está en nuestra línea de tiempo', text: 'El enlace es antiguo o la dirección tiene un error.', action: 'Ir a la página de inicio' },
    game: {
      title: 'Prueba una ronda', hint: 'Pista {n}', hidden: 'Pista {n}, oculta', showHint: 'Ver pista {n} de 3', cost: '−250 puntos',
      upTo: 'Hasta {points} puntos', yourYear: 'Tu año', earlier: 'Un año antes', later: 'Un año después', lock: 'Fijar {year}',
      correctYear: 'El año correcto', exact: 'Respuesta exacta', yearOff: '1 año de error', yearsOff: '{n} años de error', guessed: 'Tu respuesta: {year}',
      points: '{points} puntos', next: 'Siguiente ronda', again: 'Otra partida',
      end: 'Esta era la última ronda aquí. La aplicación tiene cientos más.',
    },
  },
  da: {
    round: { total: 'Dine point efter tre runder', seeTotal: 'Se dit samlede resultat' },
    skip: 'Gå til indholdet', menu: 'Hovedmenu', language: 'Sprog', home: 'GuessWhens forside',
    nav: { play: 'Prøv en runde', how: 'Sådan spiller du', daily: 'Daily 10', support: 'Hjælp', privacy: 'Privatliv' },
    badge: { soon: 'Kommer snart til', devices: 'iPhone og iPad', download: 'Hent i' },
    faqTitle: 'Spørgsmål og svar', allQuestions: 'Se alle spørgsmål',
    rights: '© {year} 12F ApS',
    notFound: { title: 'Siden er ikke på vores tidslinje', text: 'Linket er gammelt, eller der er en fejl i adressen.', action: 'Gå til forsiden' },
    game: {
      title: 'Prøv en runde', hint: 'Hint {n}', hidden: 'Hint {n}, skjult', showHint: 'Vis hint {n} af 3', cost: '−250 point',
      upTo: 'Op til {points} point', yourYear: 'Dit år', earlier: 'Et år tidligere', later: 'Et år senere', lock: 'Lås {year}',
      correctYear: 'Det rigtige årstal', exact: 'Præcist gæt', yearOff: '1 år fra', yearsOff: '{n} år fra', guessed: 'Du gættede på {year}',
      points: '{points} point', next: 'Næste runde', again: 'Spil igen',
      end: 'Det var den sidste runde her. Appen har flere hundrede til.',
    },
  },
  sv: {
    round: { total: 'Dina poäng efter tre rundor', seeTotal: 'Se ditt slutresultat' },
    skip: 'Gå till innehållet', menu: 'Huvudmeny', language: 'Språk', home: 'GuessWhens startsida',
    nav: { play: 'Prova en runda', how: 'Så spelar du', daily: 'Daily 10', support: 'Hjälp', privacy: 'Integritet' },
    badge: { soon: 'Kommer snart till', devices: 'iPhone och iPad', download: 'Hämta i' },
    faqTitle: 'Frågor och svar', allQuestions: 'Se alla frågor',
    rights: '© {year} 12F ApS',
    notFound: { title: 'Sidan finns inte på vår tidslinje', text: 'Länken är gammal, eller så är det ett fel i adressen.', action: 'Gå till startsidan' },
    game: {
      title: 'Prova en runda', hint: 'Ledtråd {n}', hidden: 'Ledtråd {n}, dold', showHint: 'Visa ledtråd {n} av 3', cost: '−250 poäng',
      upTo: 'Upp till {points} poäng', yourYear: 'Ditt år', earlier: 'Ett år tidigare', later: 'Ett år senare', lock: 'Lås {year}',
      correctYear: 'Rätt årtal', exact: 'Exakt gissning', yearOff: '1 år ifrån', yearsOff: '{n} år ifrån', guessed: 'Du gissade på {year}',
      points: '{points} poäng', next: 'Nästa runda', again: 'Spela igen',
      end: 'Det var den sista rundan här. Appen har flera hundra till.',
    },
  },
  no: {
    round: { total: 'Poengene dine etter tre runder', seeTotal: 'Se sluttresultatet ditt' },
    skip: 'Gå til innholdet', menu: 'Hovedmeny', language: 'Språk', home: 'GuessWhens forside',
    nav: { play: 'Prøv en runde', how: 'Slik spiller du', daily: 'Daily 10', support: 'Hjelp', privacy: 'Personvern' },
    badge: { soon: 'Kommer snart til', devices: 'iPhone og iPad', download: 'Last ned fra' },
    faqTitle: 'Spørsmål og svar', allQuestions: 'Se alle spørsmål',
    rights: '© {year} 12F ApS',
    notFound: { title: 'Siden er ikke på tidslinjen vår', text: 'Lenken er gammel, eller det er en feil i adressen.', action: 'Gå til forsiden' },
    game: {
      title: 'Prøv en runde', hint: 'Hint {n}', hidden: 'Hint {n}, skjult', showHint: 'Vis hint {n} av 3', cost: '−250 poeng',
      upTo: 'Opptil {points} poeng', yourYear: 'Ditt år', earlier: 'Ett år tidligere', later: 'Ett år senere', lock: 'Lås {year}',
      correctYear: 'Det riktige årstallet', exact: 'Nøyaktig gjetning', yearOff: '1 år unna', yearsOff: '{n} år unna', guessed: 'Du gjettet på {year}',
      points: '{points} poeng', next: 'Neste runde', again: 'Spill igjen',
      end: 'Det var den siste runden her. Appen har flere hundre til.',
    },
  },
  de: {
    round: { total: 'Deine Punkte nach drei Runden', seeTotal: 'Gesamtergebnis ansehen' },
    skip: 'Zum Inhalt', menu: 'Hauptmenü', language: 'Sprache', home: 'GuessWhen-Startseite',
    nav: { play: 'Runde testen', how: 'So wird gespielt', daily: 'Daily 10', support: 'Hilfe', privacy: 'Datenschutz' },
    badge: { soon: 'Bald verfügbar für', devices: 'iPhone und iPad', download: 'Laden im' },
    faqTitle: 'Fragen und Antworten', allQuestions: 'Alle Fragen ansehen',
    rights: '© {year} 12F ApS',
    notFound: { title: 'Diese Seite fehlt auf unserer Zeitleiste', text: 'Der Link ist alt oder die Adresse enthält einen Fehler.', action: 'Zur Startseite' },
    game: {
      title: 'Teste eine Runde', hint: 'Hinweis {n}', hidden: 'Hinweis {n}, verdeckt', showHint: 'Hinweis {n} von 3', cost: '−250 Punkte',
      upTo: 'Bis zu {points} Punkte', yourYear: 'Dein Jahr', earlier: 'Ein Jahr früher', later: 'Ein Jahr später', lock: '{year} festlegen',
      correctYear: 'Das richtige Jahr', exact: 'Exakter Tipp', yearOff: '1 Jahr daneben', yearsOff: '{n} Jahre daneben', guessed: 'Dein Tipp: {year}',
      points: '{points} Punkte', next: 'Nächste Runde', again: 'Nochmal spielen',
      end: 'Das war die letzte Runde hier. In der App warten Hunderte weitere.',
    },
  },
};

export function getUi(locale: string = defaultLocale) {
  return ui[locale as keyof typeof ui] ?? ui[defaultLocale];
}
