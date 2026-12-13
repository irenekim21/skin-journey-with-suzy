import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        services: 'services.html',
        testimonials: 'testimonials.html',
        about: 'about.html',
        contact: 'contact.html',
      },
    },
  },
})