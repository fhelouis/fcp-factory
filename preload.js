// FCP Factory · ponte verso il guscio. La pagina (remota su felicianochiriaco.it/factory/ o copia inclusa) usa solo queste
// funzioni; il processo principale rifiuta le chiamate che non vengono da una pagina fidata. Niente Node nel renderer.
const { contextBridge, ipcRenderer } = require('electron');
const call = ch => (...a) => ipcRenderer.invoke(ch, ...a);
contextBridge.exposeInMainWorld('factory', {
  api: 3,
  info: call('fx-info'), catalog: call('fx-catalog'), news: call('fx-news'), installed: call('fx-installed'),
  email: call('fx-email'), setEmail: call('fx-set-email'), status: call('fx-status'),
  open: call('fx-open'), launch: call('fx-launch'),
  patches: call('fx-patches'), messages: call('fx-messages'), patchGet: call('fx-patch-get'),
  remote: call('fx-remote'), remoteOpen: call('fx-remote-open') // api 3: FCP Remote di VIXER e FLUID su questo computer
});
