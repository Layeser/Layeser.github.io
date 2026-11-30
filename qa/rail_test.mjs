// The project rail scrolls by itself (also with the mouse on it), stops on pause, stays still for readers who ask for
// reduced motion, and starts when they press play.
import { chromium } from 'playwright'
const b = await chromium.launch()
const pos = (p) => p.evaluate(() => document.querySelector('[aria-roledescription="carousel"] ul').scrollLeft)
let ok = true
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
await p.goto('http://127.0.0.1:4173/en/', { waitUntil: 'networkidle' })
await p.locator('#work').scrollIntoViewIfNeeded()
const card = await p.locator('[aria-roledescription="carousel"] ul li').first().boundingBox()
await p.mouse.move(card.x + 100, card.y + 100) // the reader's mouse rests on the cards
const a = await pos(p); await p.waitForTimeout(5500); const c = await pos(p)
console.log(`autoplay: ${a} -> ${c}`); ok &&= c > a
await p.getByRole('button', { name: 'Pause the slideshow' }).click(); await p.mouse.move(5, 5)
const d = await pos(p); await p.waitForTimeout(6000); const e = await pos(p)
console.log(`paused: ${d} -> ${e}`); ok &&= d === e
const r = await (await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })).newPage()
await r.goto('http://127.0.0.1:4173/fr/', { waitUntil: 'networkidle' })
await r.locator('#work').scrollIntoViewIfNeeded(); await r.mouse.move(5, 5)
const f = await pos(r); await r.waitForTimeout(6000); const g = await pos(r)
console.log(`reduced motion: ${f} -> ${g}`); ok &&= f === g
await r.getByRole('button', { name: 'Relancer le défilement' }).click() // the mouse stays on the button
await r.waitForTimeout(6000); const h = await pos(r)
console.log(`reduced motion, after play: ${g} -> ${h}`); ok &&= h > g
await b.close(); console.log(ok ? 'rail ok' : 'rail FAILED'); process.exit(ok ? 0 : 1)
