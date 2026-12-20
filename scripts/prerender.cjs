// Render the same portfolio sections for crawlers and visitors without JS.
// React replaces this snapshot on startup to enable navigation and interactions.
const fs = require('node:fs');
const { build } = require('esbuild');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

const policy = [
  "default-src 'none'", "base-uri 'none'", "form-action 'none'",
  "script-src 'self' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com", "img-src 'self' data:",
  "connect-src 'self' https://cloudflareinsights.com", "manifest-src 'self'",
].join('; ');

async function prerender() {
  const output = 'build/index.html';
  const html = fs.readFileSync(output, 'utf8');
  const root = '<div id="root"></div>';
  if (!html.includes(root) || !html.includes('<head>')) throw Error('Unexpected build template');
  const assets = JSON.parse(fs.readFileSync('build/asset-manifest.json', 'utf8'));
  const cv = Object.values(assets.files).find(url => url.includes('/CV Jan Gebert.') && url.endsWith('.pdf'));
  if (!cv || !fs.existsSync('build' + cv)) throw Error('Missing CV asset');

  // Compile only the content components. Reuse the client build's hashed PDF.
  const entry = './build/prerender.cjs';
  await build({
    entryPoints: ['src/Pages/Home/Homescreen/index.jsx'],
    outfile: entry, platform: 'node', format: 'cjs', bundle: true, jsx: 'automatic',
    external: ['react', 'react-dom'], loader: { '.css': 'empty' },
    plugins: [{
      name: 'cv',
      setup(builder) {
        builder.onLoad({ filter: /\.pdf$/ }, () => ({ contents: cv, loader: 'text' }));
      },
    }],
  });
  try {
    const Home = require('../build/prerender.cjs').default;
    const snapshot = renderToStaticMarkup(React.createElement(Home));
    for (const section of require('../src/data/sections.json').sections) {
      if (!snapshot.includes('id="' + section.to + '"')) throw Error('Missing ' + section.to);
    }
    fs.writeFileSync(output, html
      .replace('<head>', '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">')
      .replace(root, () => '<div id="root">' + snapshot + '</div>'));
  } finally {
    fs.unlinkSync(entry);
  }
}

prerender().catch(error => { console.error(error); process.exitCode = 1; });
