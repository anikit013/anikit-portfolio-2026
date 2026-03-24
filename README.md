# Anikit Kumar Chaudhary — Portfolio

Premium Angular 17 portfolio website. Multilingual (EN/DE/NE), dark/light theme, fully standalone components.

## Tech Stack
- Angular 17 (standalone components, signals)
- TypeScript
- SCSS
- Google Fonts: Playfair Display · Outfit · JetBrains Mono

## Project Structure
```
src/app/
├── models/
│   └── i18n.model.ts          # All EN/DE/NE translations
├── services/
│   ├── i18n.service.ts        # Signal-based language switching
│   ├── theme.service.ts       # Dark/light theme toggle
│   └── toast.service.ts       # Clipboard toast notifications
├── directives/
│   ├── reveal.directive.ts    # Intersection Observer scroll reveal
│   └── tilt.directive.ts      # 3D card tilt on hover
└── components/
    ├── cursor/     Custom animated cursor
    ├── toast/      Toast notification
    ├── nav/        Sticky nav, lang switcher, active section tracking
    ├── hero/       Landing with metrics, avatar, CTAs
    ├── about/      Profile + feature cards
    ├── featured/   Flagship project spotlight with code block
    ├── experience/ Timeline with impact badges
    ├── education/  Academic cards
    ├── skills/     Interactive skill groups with chips
    ├── projects/   Project cards with spotlight effect
    ├── gallery/    Masonry photo gallery
    ├── certifications/ Certs + language fluency bars
    ├── contact/    Links, availability, CV download
    └── footer/     Branded footer
```

## Quick Start
```bash
npm install
ng serve
# open http://localhost:4200
```

## Production Build
```bash
ng build
# output in /dist
```

## Add Your Photo
In `hero.component.html`, replace `AKC` text with:
```html
<img src="assets/photo.jpg" alt="Anikit Kumar Chaudhary">
```
Place your photo in `src/assets/photo.jpg`.

## Add CV Download
Place your CV as `src/assets/Anikit_CV.pdf`.
The download links in Hero and Contact already point to `assets/Anikit_CV.pdf`.

## Add Gallery Images
In `gallery.component.ts`, add `imgSrc` to any item:
```ts
{ icon: '🏢', labelKey: 'gph1', captionKey: 'gcap1', imgSrc: 'assets/gallery/office.jpg' }
```

## Add Translations
All text lives in `src/app/models/i18n.model.ts`.
Edit EN, DE, or NE keys to update any content site-wide.
