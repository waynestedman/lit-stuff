    // vite.config.ts
    import { defineConfig } from 'vite';

    export default defineConfig({
      server: {
        port: 8080, // Specify the port
        host: 'localhost', // Specify the host
        open: true, // Automatically open the browser
      },
    });