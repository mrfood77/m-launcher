/** Tailwind config restricted to project source files to avoid scanning binaries in the repo root */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,css,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
