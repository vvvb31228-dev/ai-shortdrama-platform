const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let backendProcess;

const BACKEND_PORT = 8000;
const WEB_PORT = 3000;
const isDev = !app.isPackaged;

function startBackend() {
  // Try to start the Python backend
  const backendPath = isDev
    ? path.join(__dirname, '..', '..', 'backend')
    : path.join(process.resourcesPath, 'backend');

  try {
    backendProcess = spawn('python', ['-m', 'uvicorn', 'api:app', '--host', '0.0.0.0', '--port', String(BACKEND_PORT)], {
      cwd: backendPath,
      stdio: 'pipe',
    });
    backendProcess.stdout.on('data', (data) => {
      console.log('[Backend]', data.toString());
    });
    backendProcess.stderr.on('data', (data) => {
      console.error('[Backend]', data.toString());
    });
    backendProcess.on('error', (err) => {
      console.error('Failed to start backend:', err.message);
    });
  } catch (err) {
    console.error('Backend start error:', err);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    title: 'AI短剧漫剧平台',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    backgroundColor: '#0a0a0f',
    titleBarStyle: 'hiddenInset',
    frame: process.platform === 'darwin' ? true : true,
  });

  // Build menu
  const menuTemplate = [
    {
      label: '文件',
      submenu: [
        { label: '新建项目', accelerator: 'CmdOrCtrl+N', click: () => mainWindow.webContents.executeJavaScript('document.querySelector(\'[data-new-project]\')?.click()') },
        { type: 'separator' },
        { label: '导出视频', accelerator: 'CmdOrCtrl+E', click: () => mainWindow.webContents.executeJavaScript('document.querySelector(\'[data-export]\')?.click()') },
        { type: 'separator' },
        { label: '退出', accelerator: 'CmdOrCtrl+Q', role: 'quit' },
      ],
    },
    {
      label: '编辑',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
      ],
    },
    {
      label: '视图',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      label: '窗口',
      submenu: [
        { role: 'minimize' },
        { role: 'zoom' },
        ...(process.platform === 'darwin' ? [{ type: 'separator' }, { role: 'front' }] : [{ role: 'close' }]),
      ],
    },
    {
      label: '帮助',
      submenu: [
        { label: '关于 AI短剧漫剧平台', click: () => {
          dialog.showMessageBox(mainWindow, {
            type: 'info',
            title: '关于',
            message: 'AI短剧漫剧平台 v1.0.0',
            detail: '从创意到成片 · 一键生成 · 三端互通\n\n基于 AI 的短剧漫剧智能创作工具',
          });
        }},
      ],
    },
  ];

  if (process.platform === 'darwin') {
    menuTemplate.unshift({
      label: app.name,
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' },
      ],
    });
  }

  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);

  // Load the web app
  const webUrl = isDev
    ? http://localhost:
    : ile://;

  mainWindow.loadURL(webUrl);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  startBackend();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (backendProcess) {
    backendProcess.kill();
  }
  if (process.platform !== 'darwin') app.quit();
});

app.on('before-quit', () => {
  if (backendProcess) {
    backendProcess.kill();
  }
});
