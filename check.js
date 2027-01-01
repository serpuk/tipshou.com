// node check.js — the site's own checks (no dependencies): which addresses are sent to theshou.com/tips/<slug>, the page's links, the script.
const fs = require('fs'), assert = require('assert');
const v = JSON.parse(fs.readFileSync(__dirname + '/vercel.json', 'utf8'));
const r = v.redirects.find(x => x.destination === 'https://theshou.com/tips/:slug');
assert.ok(r && r.statusCode === 301, 'the tip page redirect');
// "/:slug(<pattern>)" the way Vercel matches it: the whole path, an optional slash at the end.
const m = /^\/:slug\((.*)\)$/.exec(r.source); assert.ok(m, 'one named slug');
const re = new RegExp('^/(' + m[1] + ')/?$');
const to = p => { const x = re.exec(p); return x ? r.destination.replace(':slug', x[1]) : null; };
for (const s of ['sample-restaurant', 'chez-test', 'privacy-bar', 'index2', '404-club', 'a1']) assert.strictEqual(to('/' + s), 'https://theshou.com/tips/' + s, s);
for (const p of ['/', '/privacy', '/privacy/', '/index', '/404', '/robots.txt', '/icon.svg', '/sitemap.xml', '/llms.txt', '/a/b', '/-x', '/x_y']) assert.strictEqual(to(p), null, p);
for (const f of fs.readdirSync(__dirname).filter(f => f.endsWith('.html'))) assert.strictEqual(to('/' + f.replace(/\.html$/, '')), null, f + ' must be excluded from the redirect');
const h = fs.readFileSync(__dirname + '/index.html', 'utf8');
assert.ok(['restaurant', 'other'].every(k => h.includes('href="https://theshou.com/start?kind=' + k + '"')) && h.includes('id="wl"'), 'Get started + the waitlist');
for (const s of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(s[1]);
console.log('all checks passed');
