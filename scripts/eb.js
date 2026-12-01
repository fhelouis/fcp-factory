// Lancia electron-builder usando Electron come Node (questo Mac non ha Node installato). Riusa le dipendenze di FCP-VIXER-app.
// uso (da FCP-FACTORY-app): ELECTRON_NO_ASAR=1 ELECTRON_RUN_AS_NODE=1 ../FCP-VIXER-app/node_modules/electron/dist/Electron.app/Contents/MacOS/Electron scripts/eb.js --mac dmg --arm64
// (electronVersion e firma ad-hoc sono in package.json; electron non e' in node_modules di questa cartella)
process.defaultApp = true; // cosi' yargs legge gli argomenti come con node
require('../../FCP-VIXER-app/node_modules/electron-builder/cli.js');
