/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",         
    "./src/**/*.{ts,tsx,js,jsx}" 
  ],
  theme: {
    extend: {
      colors: {
        background: 'white',
        foreground: 'black',
        muted: '#e5e7eb', 
        'muted-foreground': '#6b7280', 
        primary: '#3b82f6',
      },
    },
  },
  plugins: [],
};
