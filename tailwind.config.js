export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { background: "hsl(var(--background))", foreground: "hsl(var(--foreground))", border: "hsl(var(--border))", ring: "hsl(var(--ring))" },
      fontFamily: { body: "var(--font-body)", display: "var(--font-display)", mono: "var(--font-mono)" },
    },
  },
  plugins: [],
};
