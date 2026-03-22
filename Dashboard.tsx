@import "tailwindcss";

@theme {
  --color-brand-purple: #8b5cf6;
  --color-brand-dark: #0f172a;
  --color-brand-card: #1e293b;
}

@layer base {
  body {
    @apply bg-slate-950 text-slate-100 antialiased;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
  }
}

.glass-card {
  @apply bg-slate-900/50 border border-slate-800 backdrop-blur-sm rounded-2xl p-6;
}

.nav-link-active {
  @apply bg-purple-600/20 text-purple-400 border-r-4 border-purple-500;
}
