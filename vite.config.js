import { defineConfig } from 'vite'
import Pages from 'vite-plugin-pages'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    Pages({
      dirs: [
        {
          dir: 'src/views',
          baseRoute: ''
        }
      ],
      extensions: ['vue'],
      importMode: 'async'
    })
  ]
})