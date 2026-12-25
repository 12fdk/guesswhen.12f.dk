# GuessWhen Landing Page

Landing page for GuessWhen - the guess-the-year quiz game.

## About

**GuessWhen** is a quiz for one player: guess the year from hints about history, music, film, sport and pop culture. The closer you are, the more points you get.

- **Tagline**: 3 hints. 1 year. How close can you get?
- **Platform**: iOS (iPhone & iPad) - Currently in TestFlight beta
- **Features**: Daily 10, offline play, progressive hints, optional Game Center leaderboards
- **Languages of the app**: Danish, English, Swedish, Norwegian, German, Spanish
- **Languages of this site**: English, Spanish, Danish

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

Currently supports 3 languages: English (default), Spanish, and Danish. The app also supports Swedish, Norwegian and German; the site does not have them yet.

The text of all pages, also support and privacy, is in `src/i18n/translations/`. Change all three languages together.

## App Development

This landing page repo is separate from the iOS app development:
- **iOS App**: `/workspace/analytics/guesswhen` (main app repository)
- **Landing Page**: This repository (12fdk/guesswhen.12f.dk)

## License

Proprietary - 12F.dk