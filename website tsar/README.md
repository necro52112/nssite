# NecroSociety - Dark Music Collective Website

A static website for the NecroSociety music collective, featuring a "thetruthdies" inspired TV hub interface, dark aesthetic, and comprehensive artist/content management system.

## Features

- **TV Hub Interface**: Interactive CRT-style TV grid with channel browsing
- **Dark Theme**: Grim, analog aesthetic with blood splatters and CRT effects
- **Full Accessibility**: WCAG AA compliant with keyboard navigation and screen reader support
- **Responsive Design**: Mobile-first approach that works on all devices
- **Zero Dependencies**: Pure HTML, CSS, and vanilla JavaScript - no frameworks or build tools
- **Security First**: No external requests, inline scripts, or user input handling

## Site Structure

```
/index.html                 - TV Hub (entry point)
/home.html                  - Main Home page
/artists/                   - Artist directory and profiles
/videos/                    - Video gallery with filtering
/wiki/                      - Custom knowledge base
/merch/                     - Product gallery
/about/                     - About and contact
/legal/                     - Legal and content warnings
```

## Hosting

This is a static site that can be hosted on any static hosting service:

### GitHub Pages
1. Push repository to GitHub
2. Enable GitHub Pages in repository settings
3. Select source: Deploy from branch (main)

### Netlify
1. Connect repository to Netlify
2. Build command: (leave empty)
3. Publish directory: `/` (root)

### Vercel
1. Import repository in Vercel dashboard
2. Framework preset: Other
3. Build and output settings: (leave default)

### Self-Hosting
Serve the root directory with any web server (Apache, Nginx, etc.).

## Content Security Policy

Add these headers on your hosting platform:

```
Content-Security-Policy: script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none';
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

### Fallback CSP (if headers not available)
The following meta tag can be added to each HTML file as a fallback:

```html
<meta http-equiv="Content-Security-Policy" content="script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none';">
```

## Audio Behavior

- Ambient audio starts muted (autoplay policy compliance)
- Users can unmute via toggle button
- Audio state persists in memory (no localStorage)
- Respects user's reduced-motion preferences

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Android Chrome 90+

## File Organization

### CSS Architecture
- `base.css` - Reset, typography, base components
- `theme.css` - Dark theme, effects, animations
- `tv.css` - TV hub specific styles
- `home.css` - Homepage styles
- `artists.css` - Artist pages
- `videos.css` - Video gallery
- `wiki.css` - Wiki system
- `merch.css` - Merch gallery
- `about.css` - About/legal pages

### JavaScript Modules
- `data.js` - Data fetching and utility functions
- `tv.js` - TV hub interactions and modal system
- `audio.js` - Ambient audio controls
- `nav.js` - Navigation menu functionality
- `filter.js` - Content filtering system
- Additional page-specific modules

### Data Structure
All content is managed through JSON files in `/data/`:
- `artists.json` - Artist profiles and metadata
- `videos.json` - Video content and status
- `wiki.json` - Wiki categories and article listings
- `merch.json` - Product catalog

## Adding Content

### New Artist
1. Add artist object to `data/artists.json`
2. Add artist avatar to `assets/images/artists/`
3. Create artist profile page: `artists/{slug}.html`

### New Video
1. Add video object to `data/videos.json`
2. Add poster image to `assets/images/posters/`
3. Add video files to `assets/video/`
4. Optionally create detail page: `videos/{slug}.html`

### New Wiki Article
1. Add article to appropriate category in `data/wiki.json`
2. Create article HTML file: `wiki/articles/{slug}.html`

### New Merch Item
1. Add product object to `data/merch.json`
2. Add product image to `assets/images/merch/`

## Performance Optimization

- Images use `loading="lazy"` attribute
- CSS uses efficient selectors and minimal repaints
- JavaScript uses event delegation and minimal DOM manipulation
- Animations respect `prefers-reduced-motion`
- Assets are optimized for web delivery

## Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management and trapping
- Screen reader friendly
- High contrast ratios (WCAG AA)
- Skip links for navigation
- Alternative text for all images

## Security Measures

- No external dependencies or CDNs
- No inline JavaScript or styles
- No user input handling
- No form submissions
- Safe DOM manipulation only
- Content Security Policy ready
- No cookies or local storage

## Development

No build process required. Edit HTML, CSS, and JavaScript files directly.

For local development:
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

Then open http://localhost:8000

## License

- Site code: MIT License
- Content: All rights reserved to respective artists
- Fonts: SIL Open Font License 1.1 (see individual license files)

## Support

For technical issues or questions about the site, contact: tech@necrosociety.collective