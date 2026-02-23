import { Readable } from 'node:stream'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

const ALLOWED_PROVIDER_HOSTS = new Set([
  'api.openai.com',
  'generativelanguage.googleapis.com',
  'api.anthropic.com',
  'api.x.ai',
  'models.github.ai',
  'models.inference.ai.azure.com',
  'openrouter.ai',
  'api.groq.com',
  'router.huggingface.co',
  'api-inference.huggingface.co',
  'api.bytez.com',
  'api.anannas.ai',
  'cloud.olakrutrim.com',
  'api.together.xyz',
  'api.mistral.ai',
  'api.deepseek.com',
  'api.perplexity.ai',
  'api.cohere.com',
  'api.fireworks.ai',
  'integrate.api.nvidia.com',
  'api.openrouter.ai',
])

const EXTRA_ALLOWED_PROVIDER_HOSTS = (process.env.VITE_PROVIDER_PROXY_ALLOWLIST || '')
  .split(',')
  .map(host => host.trim())
  .filter(Boolean)

for (const host of EXTRA_ALLOWED_PROVIDER_HOSTS) {
  ALLOWED_PROVIDER_HOSTS.add(host)
}

type ProxyPayload = {
  url: string
  method?: string
  headers?: Record<string, string>
  body?: string
}

function readRequestBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', chunk => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function stripHopByHopHeaders(headers: Record<string, string | undefined>): Record<string, string> {
  const next: Record<string, string> = {}
  for (const [key, value] of Object.entries(headers)) {
    if (!value) continue
    const k = key.toLowerCase()
    if (
      k === 'host' ||
      k === 'connection' ||
      k === 'content-length' ||
      k === 'origin' ||
      k === 'referer' ||
      k === 'accept-encoding'
    ) {
      continue
    }
    next[key] = value
  }
  return next
}

async function handleProviderProxy(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.statusCode = 405
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  let payload: ProxyPayload
  try {
    const raw = await readRequestBody(req)
    payload = JSON.parse(raw) as ProxyPayload
  } catch {
    res.statusCode = 400
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Invalid JSON payload' }))
    return
  }

  if (!payload?.url || typeof payload.url !== 'string') {
    res.statusCode = 400
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Missing target URL' }))
    return
  }

  let target: URL
  try {
    target = new URL(payload.url)
  } catch {
    res.statusCode = 400
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Invalid target URL' }))
    return
  }

  if (!ALLOWED_PROVIDER_HOSTS.has(target.hostname)) {
    res.statusCode = 403
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: `Target host not allowed: ${target.hostname}` }))
    return
  }

  let upstream: Response
  try {
    upstream = await fetch(payload.url, {
      method: payload.method || 'GET',
      headers: stripHopByHopHeaders(payload.headers || {}),
      body: payload.body,
    })
  } catch (err) {
    res.statusCode = 502
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({
      error: 'Upstream request failed',
      detail: err instanceof Error ? err.message : String(err),
    }))
    return
  }

  res.statusCode = upstream.status
  upstream.headers.forEach((value, key) => {
    const lower = key.toLowerCase()
    if (lower === 'content-encoding' || lower === 'transfer-encoding') return
    res.setHeader(key, value)
  })

  if (!upstream.body) {
    res.end()
    return
  }

  const nodeStream = Readable.fromWeb(upstream.body as unknown as globalThis.ReadableStream<Uint8Array>)
  nodeStream.on('error', () => {
    if (!res.writableEnded) res.end()
  })
  nodeStream.pipe(res)
}

function providerProxyPlugin(): Plugin {
  return {
    name: 'provider-proxy',
    configureServer(server) {
      server.middlewares.use('/api/provider-proxy', (req, res) => {
        void handleProviderProxy(req, res)
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/provider-proxy', (req, res) => {
        void handleProviderProxy(req, res)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), providerProxyPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
