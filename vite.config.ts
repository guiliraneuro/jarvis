import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Codespaces: the browser reaches the codespace through a single https
 * address per forwarded port, so the bridge is proxied behind the dev server at
 * /__bridge instead of being opened as a second port. The proxy talks to the
 * bridge on 127.0.0.1, which keeps the bridge's own host check satisfied.
 */
const codespaces = Boolean(process.env.CODESPACES)
const BRIDGE_TARGET = `http://127.0.0.1:${Number(process.env.JARVIS_BRIDGE_PORT) || 8787}`

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Honour PORT so a second instance can run alongside the first. The bridge
    // only accepts sockets from localhost:5173-5199, so stay inside that range
    // or set JARVIS_ALLOWED_ORIGINS to match.
    port: Number(process.env.PORT) || 5173,
    ...(codespaces
      ? {
          allowedHosts: ['.app.github.dev', '.preview.app.github.dev'],
          proxy: {
            '/__bridge': {
              target: BRIDGE_TARGET,
              ws: true,
              changeOrigin: true,
              rewrite: (path: string) => path.replace(/^\/__bridge/, '') || '/',
            },
          },
        }
      : {}),
  },
  optimizeDeps: {
    // kokoro-js pulls in `phonemizer`, which carries espeak-ng as inline WASM.
    // Vite's dependency pre-bundler rewrites that initialisation and the
    // language table ends up empty — the symptom is
    // `Invalid language identifier: "en". Should be one of: .` at generate()
    // time, long after the model has loaded successfully. Serving these
    // untouched fixes it.
    exclude: ['kokoro-js', 'phonemizer', '@huggingface/transformers'],
  },
})
