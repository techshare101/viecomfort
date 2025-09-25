/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontSize: {
        base: '18px',
        lg: '20px',
        xl: '22px',
        '2xl': '24px',
        '3xl': '28px',
        '4xl': '32px',
      },
      spacing: {
        'button': '44px', // Minimum touch target size
      },
      colors: {
        'high-contrast': {
          background: '#FFFFFF',
          text: '#000000',
          primary: '#0000EE',
          success: '#006400',
          error: '#CC0000',
          warning: '#996400',
        },
      },
      fontSize: {
        base: '18px',
        lg: '20px',
        xl: '22px',
        '2xl': '24px',
        '3xl': '28px',
        '4xl': '32px',
      },
      spacing: {
        'button': '44px', // Minimum touch target size
      },
      colors: {
        // High contrast colors
        'high-contrast': {
          background: '#FFFFFF',
          text: '#000000',
          primary: '#0000EE',
          success: '#006400',
          error: '#CC0000',
          warning: '#996400',
        },
      },
    },
  },
  plugins: [],
}