import { readFileSync } from 'node:fs'
import { createServer, request } from 'node:http'

const config = JSON.parse(readFileSync('/preview/subpage.json', 'utf8').replace(/^\uFEFF/, ''))
const uuid = '11111111-1111-4111-8111-111111111111'
const shortUuid = 'preview'
const pageConfig = { uuid, name: 'Local preview', viewPosition: 0, config }
const daysLeft = 28
const expiresAt = new Date(Date.now() + daysLeft * 86_400_000).toISOString()
const sampleLink = 'vless://00000000-0000-4000-8000-000000000000@preview.invalid:443#Preview'

const subscription = {
    isFound: true,
    user: {
        shortUuid,
        username: 'Demo',
        daysLeft,
        expiresAt,
        isActive: true,
        userStatus: 'ACTIVE',
        trafficLimitStrategy: 'MONTH',
        trafficUsed: '12 GB',
        trafficLimit: '100 GB',
        lifetimeTrafficUsed: '12 GB',
        trafficUsedBytes: '12884901888',
        trafficLimitBytes: '107374182400',
        lifetimeTrafficUsedBytes: '12884901888'
    },
    links: [sampleLink],
    ssConfLinks: {},
    subscriptionUrl: 'http://localhost:3334/preview'
}

const responses = new Map([
    ['GET /health', {}],
    ['GET /api/system/metadata', {
        version: '3.1.1',
        build: { time: '', number: '' },
        git: {
            backend: { commitSha: '', branch: '', commitUrl: '' },
            frontend: { commitSha: '', commitUrl: '' }
        }
    }],
    ['GET /api/subscription-page-configs/', { total: 1, configs: [pageConfig] }],
    [`GET /api/subscription-page-configs/${uuid}`, pageConfig],
    [`GET /api/sub/${shortUuid}/info`, subscription],
    [`GET /api/subscriptions/subpage-config/${shortUuid}`, {
        webpageAllowed: true,
        subpageConfigUuid: uuid
    }]
])

createServer((req, res) => {
    const { pathname } = new URL(req.url, 'http://preview-panel')
    const response = responses.get(`${req.method} ${pathname}`)
    if (response) {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ response }))
        return
    }

    if (req.method === 'GET' && pathname === `/api/sub/${shortUuid}`) {
        res.writeHead(200, { 'Content-Type': 'text/plain' })
        res.end(Buffer.from(sampleLink).toString('base64'))
        return
    }

    res.writeHead(404).end()
}).listen(3000, '0.0.0.0')

createServer((req, res) => {
    const { pathname } = new URL(req.url, 'http://localhost')
    if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/') {
        res.writeHead(302, { Location: '/preview', 'Cache-Control': 'no-store' }).end()
        return
    }

    const upstream = request({
        hostname: 'subscription-page',
        port: 3010,
        path: req.url,
        method: req.method,
        headers: {
            ...req.headers,
            'x-forwarded-proto': 'https',
            'x-forwarded-for': req.socket.remoteAddress
        }
    }, (response) => {
        res.writeHead(response.statusCode, response.headers)
        response.pipe(res)
    })

    upstream.on('error', () => res.writeHead(502).end())
    req.pipe(upstream)
}).listen(8080, '0.0.0.0')