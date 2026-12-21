# GuessWhen Landing Page - Summary

## What Was Created

A complete landing page website for the GuessWhen iOS app, hosted on GitHub Pages at:
- **Repository**: https://github.com/12fdk/guesswhen.12f.dk
- **Live Site**: https://12fdk.github.io/guesswhen.12f.dk/ (after Pages deployment completes)

## Technology Stack

- **Framework**: Astro (static site generator)
- **Styling**: Inline CSS with design tokens matching iOS app
- **Hosting**: GitHub Pages
- **Deployment**: Automated via GitHub Actions

## Design Decisions

All design decisions are documented in `design.md`. Key points:

### Color Palette (from iOS app)
- Background: #0E0B15 (dark)
- Cards: #16121F
- Borders: #30263F
- Primary Violet: #A855F7
- Light Violet: #D0A6FF
- Text: #F8F6FA
- Secondary Text: #A89BB8

### Typography
- System font stack (SF Pro Rounded for iOS consistency)
- Large bold logo "WHEN?" with violet question mark
- Clear hierarchy with secondary text for descriptions

### Layout
- Hero section with logo and tagline
- App preview mockup image
- Features grid highlighting game mechanics
- "Perfect for" section with use cases
- Final CTA section
- Responsive design (mobile-first)

## Content Structure

1. **Hero Section**: Logo, tagline "3 hints. 1 year. Closest wins.", description, App Store badge
2. **App Preview**: Design mockup screenshot from iOS app
3. **How to Play**: 4 feature cards explaining core mechanics
4. **Features**: 4 additional feature cards highlighting capabilities
5. **Perfect For**: Use cases grid
6. **Final CTA**: Download call-to-action

## App Information Captured

From the iOS app documentation and metadata:

- **App Name**: GuessWhen: Year Quiz
- **Tagline**: 3 hints. 1 year. Closest wins.
- **Description**: Year-guessing party quiz game
- **Features**: 
  - Three-hint mystery format
  - Timeline slider for guessing
  - Local multiplayer (2+ players, one device)
  - Completely offline
  - Progressive hint reveal
  - Share results
  - Danish and Global hint pools at launch
- **Use Cases**: Game nights, birthdays, dinner parties, trivia lovers
- **Privacy Policy**: https://guesswhen.app/privacy
- **Support**: https://guesswhen.app/support

## GitHub Setup

- **Organization**: 12fdk
- **Repository**: guesswhen.12f.dk
- **Visibility**: Public
- **Pages**: Enabled on main branch
- **CI/CD**: GitHub Actions workflow for automatic deployment

## Assets

Copied from iOS app repository:
- `app-mockup.png`: Design mockup from `reference/WHEN_design_mockup.png`
- `app-icon.png`: App icon from `GuessWhen/Assets.xcassets/AppIcon.appiconset/icon.png`
- `favicon.svg`: Custom SVG favicon with "WHEN?" logo

## Files Created

```
guesswhen.12f.dk/
├── .github/workflows/deploy.yml    # GitHub Actions deployment
├── src/
│   ├── layouts/Layout.astro        # Base layout with design tokens
│   ├── components/
│   │   ├── Logo.astro              # WHEN? logo component
│   │   ├── AppStoreBadge.astro     # App Store download badge
│   │   └── FeatureCard.astro       # Feature card component
│   └── pages/index.astro           # Main landing page
├── public/
│   ├── app-mockup.png              # Design mockup
│   ├── app-icon.png                # App icon
│   ├── favicon.svg                 # Custom favicon
│   └── favicon.ico                 # Generated favicon
├── design.md                       # Complete design documentation
├── README.md                       # Project documentation
├── astro.config.mjs                # Astro configuration
└── package.json                    # Dependencies
```

## Next Steps

1. **Wait for GitHub Pages deployment** (automatic, ~2-5 minutes after push)
2. **Update App Store link** when app is submitted to App Store
3. **Add actual App Store badge** (replaces placeholder)
4. **Consider adding**:
   - Video demo
   - More screenshots
   - Testimonials/reviews
   - Social media links
   - Analytics tracking

## Questions for Later

Documented for future consideration:

1. **Domain**: Should we set up a custom domain (guesswhen.12f.dk or guesswhen.app)?
2. **Localization**: Landing page in Danish as well as English?
3. **Analytics**: Add Google Analytics or privacy-focused analytics?
4. **Social**: Link to social media accounts when created?
5. **Email**: Add newsletter signup or contact form?
6. **Pricing**: Will pricing information be added when decided?
7. **Beta Testing**: Add TestFlight signup or beta testing information?

## App Development Status (from documentation)

Based on the iOS app documentation:

- **Current Status**: Development phase (not yet in App Store)
- **Target Date**: January 29, 2027
- **Data**: 355/4,000 rounds complete (8.875%)
- **Features in MVP**: 
  - Solo or local multiplayer (1-4 players)
  - Country hint pools (Denmark + Global first)
  - Year slider with +/- controls
  - Three hints per round
  - Offline play
- **Future Features**: Online multiplayer, host mode, daily quiz, etc.

## Notes

- The landing page matches the iOS app's dark neon aesthetic
- All colors and design tokens are extracted from the app's Theme.swift file
- The design mockup image is from the reference materials
- The site is fully static and fast-loading
- GitHub Actions will automatically deploy on each push to main