/* Tailwind config: colours, fonts and the little animations used on the site */
tailwind.config = {
  theme: {
    screens: { xs: '400px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px', '3xl': '1920px' },
    extend: {
      colors: {
        ink: '#0b0b0a',        // page background
        coal: '#151513',       // raised surfaces
        paper: '#efeee8',      // main text
        mute: '#8d8c85',       // secondary text
        lime: '#d4ff3a'        // accent
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '.25' } }
      },
      animation: { marquee: 'marquee 38s linear infinite', blink: 'blink 1.6s ease-in-out infinite' }
    }
  }
};
