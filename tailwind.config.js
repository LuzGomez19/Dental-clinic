/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  important:true,
  theme: {
    extend: {
      screens: {
        xs: '425px',
      },
      colors: {
        primaryColor: '#516EFF',
        secondaryColor: '#FFD700',
        textColor: '#7777',
        bgColor: '#F8FAFC',
      },
      fontFamily: {
        interSemibold: 'Inter-semibold',
        interBold: 'Inter-bold',
      },
    },
  },
  plugins: [],
}

