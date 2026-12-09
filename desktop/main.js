// Speakopat English for Windows: a window around the live site, so it always has the newest lessons.
const { app, BrowserWindow, shell } = require('electron');
const URL = 'https://speakopat.github.io/speakopat/';
function open() {
  const win = new BrowserWindow({ width: 1200, height: 820, minWidth: 380, backgroundColor: '#ffd23f', title: 'Speakopat English', autoHideMenuBar: true, icon: __dirname + '/icon.png' });
  win.loadURL(URL);
  // links to other sites (YouTube pages, help) open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (!url.startsWith(URL)) shell.openExternal(url); return { action: url.startsWith(URL) ? 'allow' : 'deny' } });
}
app.whenReady().then(open);
app.on('window-all-closed', () => app.quit());
