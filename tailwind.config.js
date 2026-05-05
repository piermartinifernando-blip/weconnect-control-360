/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        wc: {
          bg: '#0a0a0f', surface: '#12121a', surface2: '#1a1a26',
          border: '#2a2a3a', accent: '#8b5cf6', accent2: '#a78bfa',
          green: '#10b981', red: '#ef4444', amber: '#f59e0b',
          cyan: '#06b6d4', pink: '#ec4899', text: '#e8e8f0', text2: '#8888a0',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    }
  },
  plugins: []
}
