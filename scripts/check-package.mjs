// Inspect npm's file list so a missing files entry fails before a release.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { lstatSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const cwd = fileURLToPath(new URL('../', import.meta.url))
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)))
assert.equal(manifest.icon, './icon.svg')
const icon = new URL('../icon.svg', import.meta.url)
assert.ok(lstatSync(icon).isFile(), 'icon.svg must be a regular file')
assert.match(readFileSync(icon, 'utf8'), /^<svg\b[^>]*>[\s\S]+<\/svg>\s*$/)
const args = ['pack', '--dry-run', '--json', '--ignore-scripts']
const [pack] = JSON.parse(execFileSync('npm', args, { cwd, encoding: 'utf8' }))
for (const path of ['icon.svg', 'lib/index.js', 'cordis.patch.yml']) {
  assert.ok(pack.files.some(file => file.path === path && file.size > 0), 'Missing package file ' + path)
}
console.log('Verified icon and plugin files for ' + pack.id)
