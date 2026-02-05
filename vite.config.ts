import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      // This is critical: It allows 'process.env.API_KEY' to work in the browser code
      // by replacing it with the value from Vercel environment variables at build time.
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  }
})