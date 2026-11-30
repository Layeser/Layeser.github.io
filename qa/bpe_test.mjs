// The TypeScript BPE must give exactly the ids of the portfolio's Python code (golden file from export_bpe.py).
//   node qa/bpe_test.mjs
import { build } from 'esbuild'
import { readFileSync } from 'node:fs'

const out = await build({ entryPoints: ['src/demos/bpe.ts'], bundle: true, format: 'esm', write: false, platform: 'node' })
const { Bpe } = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'))
const golden = JSON.parse(readFileSync('qa/bpe_golden.json', 'utf8'))
let failures = 0
for (const lang of Object.keys(golden)) {
  const bpe = new Bpe(JSON.parse(readFileSync(`public/demos/bpe/${lang}.json`, 'utf8')))
  for (const { text, ids } of golden[lang]) {
    const got = bpe.encode(text)
    const same = got.length === ids.length && got.every((v, i) => v === ids[i])
    const round = bpe.decode(got) === text
    if (!same || !round) {
      failures++
      console.log(`FAIL ${lang} ${JSON.stringify(text)}\n  python ${ids}\n  ts     ${got}`)
    }
  }
  console.log(`${lang}: ${golden[lang].length} sentences checked`)
}
console.log(failures ? `${failures} mismatch(es)` : 'TypeScript ids == Python ids, decode(encode(x)) == x')
process.exit(failures ? 1 : 0)
