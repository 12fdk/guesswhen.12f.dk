# GuessWhen Landing Page

Landing page for GuessWhen - the year-guessing party quiz game.

## About

**GuessWhen** is a social trivia game where players guess the year based on three hints from different categories (history, music, sports, pop culture). Perfect for game nights, birthdays, and parties.

- **Tagline**: 3 hints. 1 year. Closest wins.
- **Platform**: iOS (iPhone & iPad) - Currently in TestFlight beta
- **Features**: Local multiplayer, offline play, progressive hints, Danish hint pool at launch
- **Languages**: English, Spanish, Danish

## Tech Stack

- **Framework**: [Astro](https://astro.build) - Static site generator
- **Styling**: Inline CSS with design tokens
- **Hosting**: GitHub Pages (custom domain: guesswhen.12f.dk)

## Development

```sh
npm install
npm run dev
```

Starts local dev server at `localhost:4321`

## Build

```sh
npm run build
```

Builds production site to `./dist/` and checks for placeholder text.

## Design

See `design.md` for complete design documentation including:
- Color palette (matching iOS app)
- Typography
- Component structure
- Design decisions

## App Information

- **Status**: TestFlight beta (App Store release coming soon)
- **Support**: https://guesswhen.12f.dk/support
- **Privacy**: https://guesswhen.12f.dk/privacy

## Repository

- **GitHub**: https://github.com/12fdk/guesswhen.12f.dk
- **Live Site**: https://guesswhen.12f.dk

## Language Support

Currently supports 3 languages: English (default), Spanish, and Danish. Danish is the home market and matches the iOS app UI language.

Additional languages (Swedish, Norwegian, German) will be added when the app supports those hint pools.

## App Development

This landing page repo is separate from the iOS app development:
- **iOS App**: `/workspace/analytics/guesswhen` (main app repository)
- **Landing Page**: This repository (12fdk/guesswhen.12f.dk)

## License

Proprietary - 12F.dk