module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif'],
      },
      colors: {
        'traffic-amber': '#f59e0b',
        'traffic-blue': '#2563eb',
        'traffic-emerald': '#10b981',
      },
      backgroundImage: {
        'mesh-gradient':
          'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.18), transparent 45%), radial-gradient(circle at 80% 0%, rgba(16,185,129,0.15), transparent 45%)',
        'panel-glow': 'linear-gradient(145deg, rgba(30,64,175,0.4), rgba(15,23,42,0.6))',
      },
      boxShadow: {
        panel: '0 25px 60px -25px rgba(15,23,42,0.8)',
        ring: '0 0 0 1px rgba(148,163,184,0.25)',
      },
      borderRadius: {
        '4xl': '2.25rem',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.45' },
        },
        blink: {
          '0%': { opacity: '0.2' },
          '50%': { opacity: '1' },
          '100%': { opacity: '0.2' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 6s ease-in-out infinite',
        blink: 'blink 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};