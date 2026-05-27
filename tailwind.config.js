/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        neural: '#00ffcc',
        'neural-dim': '#00ffcc44',
        'neural-faint': '#00ffcc11',
        void: '#000508',
        'void-2': '#050f1a',
        plasma: '#ff6ec7',
        amber: '#ff9900',
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'],
        display: ['"Syne"', 'sans-serif'],
        orb: ['"Orbitron"', 'monospace'],
      },
      animation: {
        'blink': 'blink 0.8s step-end infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'scan': 'scan 4s linear infinite',
        'glitch': 'glitch 0.3s ease infinite',
        'fadeup': 'fadeup 0.8s cubic-bezier(0.23,1,0.32,1) forwards',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 20px rgba(0,255,204,0.3)' }, '50%': { boxShadow: '0 0 50px rgba(0,255,204,0.7)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100vh)' } },
        glitch: {
          '0%': { clipPath: 'polygon(0 0, 100% 0, 100% 35%, 0 35%)' },
          '50%': { clipPath: 'polygon(0 65%, 100% 65%, 100% 100%, 0 100%)' },
          '100%': { clipPath: 'none' },
        },
        fadeup: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
