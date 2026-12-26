/**
 * Vite config
 *
 * `base: './'` makes the built page load its files by relative path. GitHub Pages serves a project
 * at /REPO-NAME/, not at the root, so absolute paths such as /assets/app.js would return 404.
 * Relative paths work under any repository name.
 */
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
})
