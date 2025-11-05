module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Sans"', 'ui-sans-serif', 'system-ui'],
      },
      backgroundImage: {
        'traffic-gradient':
          'radial-gradient(circle at top, rgba(255,255,255,0.04), transparent 55%), linear-gradient(135deg, #0f172a 0%, #1e3a8a 45%, #2563eb 100%)',
      },
      boxShadow: {
        glass: '0 30px 60px -15px rgba(15,23,42,0.45)',
      },
    },
  },
  plugins: [],
};