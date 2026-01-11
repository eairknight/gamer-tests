# Level Up Perks - Landing Page App

A high-performance landing page application built with Vite, React, Tailwind CSS, React Router, and Framer Motion. This app features a device selection gate and an age-gated rewards page with smooth animations.

## Features

- ⚡ **Vite** - Lightning fast build tool and dev server
- ⚛️ **React 18** - Modern React with hooks
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🚀 **React Router v6** - Client-side routing
- 🎭 **Framer Motion** - Smooth page transitions and animations
- 📱 **Mobile-First Design** - Optimized for TikTok traffic
- 🎮 **Gaming Aesthetic** - Dark theme with green accents (Playful style)

## Project Structure

```
├── src/
│   ├── components/
│   │   └── Icons.jsx          # Icon components (iPhone, Android, Steps)
│   ├── pages/
│   │   ├── Home.jsx           # Device selection gate (Route: /)
│   │   └── Rewards.jsx        # Age gate + rewards content (Route: /rewards/:device)
│   ├── config.js              # Tracking links configuration
│   ├── App.jsx                # Main app with routing
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles + Tailwind
├── index.html                 # HTML entry point
├── package.json               # Dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind configuration
└── postcss.config.js          # PostCSS configuration
```

## Routes

1. **Home (/)**: Device selection gate
   - Select iPhone or Android
   - Navigates to `/rewards/iphone` or `/rewards/android`

2. **Rewards (/rewards/:device)**: Age gate + content
   - Age verification (21+)
   - "YES I AM 21+" button links to tracking URL based on device
   - 4-step earning process display
   - Dynamic content based on device selection

## Configuration

### Tracking Links

Edit `src/config.js` to update your ClickFlare tracking links:

```javascript
export const TRACKING_LINKS = {
  IPHONE_TRACKING_LINK: 'https://your-clickflare-iphone-link.com',
  ANDROID_TRACKING_LINK: 'https://your-clickflare-android-link.com',
};
```

**Note**: These are global links that will be geo-targeted by your ClickFlare tracker.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Design System

### Colors
- **Primary Green**: `#00d632` (playful-green)
- **Dark Background**: `#1a1a1a` (playful-dark)
- **Darker Background**: `#0d0d0d` (playful-darker)

### Typography
- System font stack: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', ...`
- Mobile-first responsive sizing

## Development Notes

- **Mobile-First**: All designs prioritize mobile experience (TikTok traffic)
- **Animations**: Framer Motion handles page transitions and micro-interactions
- **Performance**: Optimized with Vite's build pipeline
- **SEO**: Meta tags should be added to `index.html` for production

## License

Private project - All rights reserved