import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import purgecss from '@fullhuman/postcss-purgecss'

// The full theme CSS stays in src/theme/css. Production builds drop unused rules.
export default defineConfig(({ command }) => ({
  base: './',
  plugins: [react()],
  css: {
    postcss: {
      plugins:
        command === 'build'
          ? [
              purgecss({
                content: ['./index.html', './src/**/*.{js,jsx}'],
                safelist: { standard: [/^swiper/, /^is-/, /^btn/, 'html', 'body'] },
              }),
            ]
          : [],
    },
  },
}))
