// Configurazione electron-builder di FCP Factory = quella di package.json + finestra del .dmg con i README licenza/privacy (03/12).
// uso (da FCP-FACTORY-app): ... scripts/eb.js --mac dmg --arm64 --config scripts/factory-builder.js
const base = require('../package.json').build;
module.exports = { ...base, dmg: require('../../FCP-VIXER-app/scripts/dmg-contents.js')('factory'),
  ...require('../../FCP-VIXER-app/scripts/win-contents.js')('factory', base) }; // 03/12: README anche nel setup .exe
