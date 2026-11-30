// Captions written in a real browser (Chromium, onnxruntime-web) must match the Python ONNX pipeline on the samples
// (expected values: scripts/demos/export_captioning.py's pipeline run on public/demos/captioning/samples).
//   npm run build && npx vite preview --port 4173 & node qa/caption_browser_test.mjs [screenshot.png]
import { chromium } from 'playwright'

const expected = {
  surfer: 'a surfer rides a wave',
  climber: 'a person is climbing up a cliff',
  football: 'a group of football players are running on a field',
  beach: 'a man walks along the beach',
}
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: 'dark' })).newPage()
const errors = []
p.on('pageerror', (e) => errors.push(String(e)))
await p.goto('http://127.0.0.1:4173/en/projects/ml-from-scratch/', { waitUntil: 'networkidle' })
let failures = 0
for (const [name, want] of Object.entries(expected)) {
  const t0 = Date.now()
  await p.locator(`button:has(img[src$="/${name}.jpg"])`).click()
  await p.waitForFunction(() => !document.querySelector('#demo-caption ~ div p.text-2xl'), null, { timeout: 10000 }).catch(() => {})
  const cap = p.locator('#demo-caption ~ div p.text-2xl')
  await cap.waitFor({ timeout: 240000 })
  const got = (await cap.innerText()).replace(/[“”]/g, '')
  const ok = got === want
  failures += ok ? 0 : 1
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: "${got}"${ok ? '' : ` (python: "${want}")`}  ${((Date.now() - t0) / 1000).toFixed(1)} s`)
  if (process.argv[2] && name === 'surfer') {
    await p.locator('#demo-caption ~ div button[aria-pressed]').nth(1).click()
    await p.locator('#demo-caption').locator('xpath=..').screenshot({ path: process.argv[2] })
  }
}
console.log(errors.length ? `page errors: ${errors}` : 'no page errors')
await b.close()
process.exit(failures || errors.length ? 1 : 0)
