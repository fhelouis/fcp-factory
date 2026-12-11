// PDF della guida di FCP Factory (EN -> FCP-Factory_Guide.pdf, IT -> FCP-Factory_Guida.pdf) in sito-2.0/doc
// uso (da FCP-VIXER-app): node_modules/electron/dist/Electron.app/Contents/MacOS/Electron ../FCP-FACTORY-app/guide/guida-pdf.js
const { app, BrowserWindow } = require('electron'); const fs = require('fs'), path = require('path');
const H = __dirname, M = path.join(H, '..', '..', 'manual'), D = path.join(H, '..', '..', 'sito-2.0', 'doc');
app.on('window-all-closed', () => {});
app.whenReady().then(async () => {
  const ff = (fam, wt, f) => { try { return `@font-face{font-family:'${fam}';font-weight:${wt};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(M, 'fonts', f)).toString('base64')}) format('woff2')}\n`; } catch (e) { return ''; } };
  const fonts = ff('Raleway', 700, 'raleway-latin-700-normal.woff2') + ff('Inter', 400, 'inter-latin-400-normal.woff2');
  for (const [k, out] of [['en', 'FCP-Factory_Guide.pdf'], ['it', 'FCP-Factory_Guida.pdf']]) {
    const tmp = path.join(app.getPath('temp'), 'fcp-factory-' + k + '.html'); fs.writeFileSync(tmp, fs.readFileSync(path.join(H, 'guide-' + k + '.html'), 'utf8').replace('/*FONTS*/', fonts));
    const w = new BrowserWindow({ show: false, width: 900, height: 1200 }); await w.loadFile(tmp); await new Promise(r => setTimeout(r, 800));
    const pdf = await w.webContents.printToPDF({ pageSize: 'A4', printBackground: true, margins: { top: 0.45, bottom: 0.6, left: 0.35, right: 0.35 }, displayHeaderFooter: true, headerTemplate: '<div></div>',
      footerTemplate: `<div style="font:8px Arial;color:#888;width:100%;text-align:center">FCP Factory · ${k === 'it' ? 'Guida' : 'Guide'} · <span class="pageNumber"></span>/<span class="totalPages"></span></div>` });
    fs.writeFileSync(path.join(D, out), pdf); w.destroy(); console.log(out, pdf.length);
  }
  app.quit();
});
