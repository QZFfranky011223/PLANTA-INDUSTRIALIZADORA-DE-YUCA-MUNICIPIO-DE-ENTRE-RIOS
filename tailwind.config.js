/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}", // analiza todos tus archivos en src
  ],
  theme: {
    extend: {
      colors: {
        brand: "#63594D",   // marrón principal
        accent: "#D6E4C3",  // verde suave
        neutral: "#EAE3D1", // beige claro
      },
    },
  },
  plugins: [],
};
