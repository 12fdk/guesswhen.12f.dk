# GuessWhen Landing Page

Landing page for GuessWhen - the guess-the-year quiz game.

## About

**GuessWhen** is a quiz for one player: guess the year from hints about history, music, film, sport and pop culture. The closer you are, the more points you get.

- **Tagline**: 3 hints. 1 year. How close can you get?
- **Platform**: iOS (iPhone & iPad) - Currently in TestFlight beta
- **Features**: Daily 10, offline play, progressive hints, optional Game Center leaderboards
- **Languages of the app**: Danish, English, Swedish, Norwegian, German, Spanish
- **Languages of this site**: the same six

## Tech Stack

- **Framework**: [Astro](https://astro.build) - Static site generator
- **Styling**: Plain CSS. Tokens in `src/styles/global.css`, the rest in each component
- **Hosting**: GitHub Pages (custom domain: guesswhen.12f.dk)

## Development

```sh
npm install
npm run dev
```

Starts local dev server at `localhost:4321`

## Test

```sh
npm test
```

Checks the points of the playable round.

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

English (default), Spanish, Danish, Swedish, Norwegian and German, the same as the app. Page texts are in `src/i18n/translations/`, short interface texts in `src/i18n/ui.ts`. Change all six languages together. Make internal links with `pageUrl()`: support and privacy in English have no `/en/`.

## When the app is released

Set `appIsLive` to `true` in `src/i18n/config.ts`. All badges then link to the App Store.

## Pictures and rounds

Everything comes from the app repository: the framed phones and iPads in `src/assets/phones/` (`build/store/raw` in the frame of `tools/store/frame.py`), the share images in `public/og/` (the App Store header), the artwork in `src/assets/art/`, and the three playable rounds in `src/data/rounds.json` (the release bank, with the app's own translations). Do not edit the text of a round here.

## App Development

This landing page repo is separate from the iOS app development:
- **iOS App**: `/workspace/analytics/guesswhen` (main app repository)
- **Landing Page**: This repository (12fdk/guesswhen.12f.dk)

## License

Proprietary - 12F.dk