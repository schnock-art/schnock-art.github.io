const fs = require('node:fs');
const esbuild = require('esbuild');

async function main() {
  const serve = process.argv.includes('--serve');
  const options = {
    entryPoints: { app: 'src/index.js' },
    outdir: 'build/static',
    bundle: true,
    minify: !serve,
    jsx: 'automatic',
    loader: { '.js': 'jsx', '.pdf': 'file' },
    publicPath: '/static',
    assetNames: 'media/[name]-[hash]',
    entryNames: serve ? '[name]' : '[name]-[hash]',
    define: { 'process.env.NODE_ENV': JSON.stringify(serve ? 'development' : 'production') },
    target: 'es2020',
    logLevel: 'info',
  };

  if (serve) {
    const ctx = await esbuild.context({ ...options, outdir: 'public/static', write: false });
    await ctx.watch();
    await ctx.serve({ servedir: 'public', host: '127.0.0.1', port: Number(process.env.PORT || 3000) });
    return;
  }

  fs.rmSync('build', { recursive: true, force: true });
  fs.cpSync('public', 'build', { recursive: true });
  const { metafile } = await esbuild.build({ ...options, metafile: true });
  const outputs = Object.keys(metafile.outputs);
  let html = fs.readFileSync('public/index.html', 'utf8');
  for (const ext of ['js', 'css']) {
    const path = outputs.find(name => name.startsWith('build/static/app-') && name.endsWith('.' + ext));
    const placeholder = '/static/app.' + ext;
    if (!path || !html.includes(placeholder)) throw Error('Missing asset: ' + placeholder);
    html = html.replace(placeholder, path.slice('build'.length));
  }
  fs.writeFileSync('build/index.html', html);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
