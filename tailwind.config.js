/** @type {import('tailwindcss').Config} */
export default {
  // Make sure this path correctly points to your source files!
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This covers all JS/TS files in your src folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',  // Main blue
        primaryHover: '#1E4FCE',
        gradientLight: '#F8FAFF',
        gradientDark: '#E0F2FF',
        textPrimary: '#1E293B',
        textSecondary: '#475569',
        placeholder: '#64748B',
        success: '#10B981',
      },
    },
  },
};
  