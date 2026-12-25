# GuessWhen Landing Page - Design Decisions

## Brand Identity
**Name**: WHEN? (GuessWhen)
**Concept**: Guess-the-year quiz for one player
**Tagline**: "3 hints. 1 year. How close can you get?"
**Positioning**: Social trivia game for game nights, birthdays, and parties

## Color Palette
Directly from the iOS app theme (GuessWhen/Views/Theme.swift):

| Token | Hex | Usage |
|-------|-----|-------|
| Background | #0E0B15 | Page background |
| Card | #16121F | Card backgrounds, elevated surfaces |
| Border | #30263F | Card borders, dividers |
| Primary Violet | #A855F7 | Accent color, question mark in logo |
| Light Violet | #D0A6FF | Primary buttons, highlights |
| Secondary Text | #A89BB8 | Muted text, descriptions |
| Primary Text | #F8F6FA | Main text content |

## Typography
- **Font Family**: System font stack (SF Pro Rounded for iOS consistency)
- **Logo**: Bold weight (900) with "WHEN" in white, "?" in violet
- **Headings**: Bold, large scale for impact
- **Body**: Readable size with secondary color for descriptions

## Design Principles
- Dark mode aesthetic (matches app experience)
- High contrast for readability
- Rounded cards (18px border radius)
- Generous spacing (20px+ padding)
- Minimal, focused design
- No ads, no clutter

## Visual Elements
- **Logo**: Large "WHEN?" with violet question mark
- **Timeline motif**: Emphasize the year/time slider concept
- **Card-based layout**: Consistent with app UI
- **Gradient accents**: Subtle violet gradients for depth

## Content Structure
1. Hero section with logo and tagline
2. App store badges (iOS first)
3. Feature highlights from App Store description
4. Visual mockup/screenshots placeholder
5. CTA to download

## Technical Decisions
- **Framework**: Astro (static site, fast loading)
- **Styling**: Inline CSS with design tokens
- **Responsive**: Mobile-first approach
- **Performance**: No heavy JS, minimal dependencies
- **Hosting**: GitHub Pages

## App Features to Highlight
- Three-hint mystery format across categories
- Timeline slider for guessing
- Single player, with Daily 10: the same ten rounds for everyone
- Completely offline
- Progressive hint reveal
- Share results
- Questions from one country or the whole world, in six languages