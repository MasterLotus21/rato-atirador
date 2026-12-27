const { app, BrowserWindow, Menu, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({ fullscreen: true, backgroundColor: '#0b0806' });
  win.loadFile('index.html');
  // F11 alterna tela cheia (Alt+F4 fecha o jogo)
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      e.preventDefault();
    }
  });
  autoUpdater.on('update-downloaded', async () => {
    const { response } = await dialog.showMessageBox(win, {
      message: 'Uma versão nova do jogo foi baixada.',
      buttons: ['Reiniciar e atualizar', 'Depois'],
      cancelId: 1
    });
    if (response === 0) autoUpdater.quitAndInstall();
  });
  if (app.isPackaged) autoUpdater.checkForUpdates().catch(() => {});
});

app.on('window-all-closed', () => app.quit());
