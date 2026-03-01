/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      // ─── Brand Colors ───────────────────────────────────────────
      colors: {
        aoa: {
          white:   '#F3F7FA', // Whitish Blue — backgrounds, light sections
          blue:    '#345E7D', // Dark Blue — primary, nav, headings
          sienna:  '#C4743A', // Burnt Sienna — CTAs, accents, highlights
          // Derived shades for flexibility
          'blue-light':  '#4A7A9B', // lighter tint for hover states
          'blue-dark':   '#1E3D52', // deeper shade for active/pressed
          'sienna-light':'#D4895A', // lighter tint for hover states
          'sienna-dark': '#A35A28', // deeper shade for active/pressed
        },
      },

      // ─── Typography ─────────────────────────────────────────────
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],       // Titles, hero headings
        body:    ['Glacial Indifference', 'sans-serif'], // Body copy, nav, buttons
      },
      fontSize: {
        // Accessible base sizes — min 16px for body
        'body-sm':  ['1rem',    { lineHeight: '1.6' }],       // 16px
        'body':     ['1.125rem',{ lineHeight: '1.7' }],       // 18px
        'body-lg':  ['1.25rem', { lineHeight: '1.7' }],       // 20px
        'heading-sm':['1.5rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }], // 24px
        'heading':  ['2rem',    { lineHeight: '1.2', letterSpacing: '-0.02em' }], // 32px
        'heading-lg':['2.5rem', { lineHeight: '1.15',letterSpacing: '-0.02em' }], // 40px
        'display':  ['3.5rem',  { lineHeight: '1.1', letterSpacing: '-0.03em' }], // 56px
        'display-lg':['4.5rem', { lineHeight: '1.05',letterSpacing: '-0.03em' }], // 72px
      },

      // ─── Spacing ─────────────────────────────────────────────────
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        'section': '6rem',   // Standard vertical section padding
      },

      // ─── Border Radius ───────────────────────────────────────────
      borderRadius: {
        'card': '0.75rem',   // Consistent card rounding
      },

      // ─── Box Shadow ──────────────────────────────────────────────
      boxShadow: {
        'card':    '0 2px 16px rgba(52, 94, 125, 0.10)',
        'card-hover': '0 6px 28px rgba(52, 94, 125, 0.18)',
        'cta':     '0 4px 20px rgba(196, 116, 58, 0.30)',
      },

      // ─── Max Width ───────────────────────────────────────────────
      maxWidth: {
        'content': '72rem',  // 1152px — comfortable reading/layout width
        'prose':   '65ch',   // Readable line length for body text
      },
    },
  },

  // ─── Accessibility Plugin ──────────────────────────────────────
  plugins: [
    // Uncomment after: npm install -D @tailwindcss/forms
    // require('@tailwindcss/forms'),
  ],
};