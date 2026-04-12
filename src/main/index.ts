import {
  app,
  shell,
  BrowserWindow,
  ipcMain,
  desktopCapturer,
  globalShortcut,
  screen,
  session
} from 'electron'
import path, { join } from 'path'
import fs from 'fs'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { SecureStorage, ALLOWED_KEY_NAMES, AllowedKeyName } from './secureStorage'

import registerIpcHandlers from './logic/arkis-memory-save'
import registerSystemHandlers from './logic/get-system-info'
import registerFileSearch from './logic/file-search'
import registerFileOps from './logic/file-ops'
import registerFileWrite from './logic/file-write'
import registerFileRead from './logic/file-read'
import registerFileOpen from './logic/file-open'
import registerDirLoader from './logic/dir-load'
import registerFileScanner from './logic/file-launcher'
import registerAppLauncher from './logic/app-launcher'
import registerNotesHandlers from './logic/notes-manager'
import registerWebAgent from './logic/web-agent'
import registerGhostControl from './logic/ghost-control'
import registerterminalControl from './logic/terminal-control'
import registerGalleryHandlers from './logic/gallery-manager'
import registerGmailHandlers from './logic/gmail-manager'
import registerLocationHandlers from './logic/live-location'
import registerAdbHandlers from './logic/adb-manager'
import registerRealityHacker from './logic/reality-hacker'
import registerArkisCoder from './services/arkis-coder'
import registerTelekinesis from './logic/telekinesis'
import registerPermanentMemory from './logic/permanent-memory'
import registerWormhole from './services/wormhole'
import registerOracle from './services/RAG-oracle'
import registerDeepResearch from './services/deep-research'
import registerWidgetMaker from './auto/widget-manager'
import registerWebsiteBuilder from './auto/website-builder'
import registerWorkflowManager from './workflow/workflow-manager'
import registerDropZoneControl from './handlers/SmartDropZone-Handler'
import registerScreenPeeler from './handlers/ScreenPeeler-handler'
import registerPhantomKeyboard from './handlers/PhantomControl-handler'
import registerSecurityVault from './security/Security'
import registerLockSystem from './security/lock-system'
import { initializeBrain, registerBrainHandlers } from './brain'

app.commandLine.appendSwitch('use-fake-ui-for-media-stream')

if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient('arkis', process.execPath, [path.resolve(process.argv[1])])
  }
} else {
  app.setAsDefaultProtocolClient('arkis')
}

const gotTheLock = app.requestSingleInstanceLock()
if (!gotTheLock) {
  app.quit()
}

let mainWindow: BrowserWindow | null = null
let isOverlayMode = false

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    show: false,
    fullscreen: true,
    autoHideMenuBar: true,
    frame: false,
    transparent: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      backgroundThrottling: false,
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: true,
      allowRunningInsecureContent: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    if (mainWindow) mainWindow.show()
  })

  ipcMain.on('window-min', () => mainWindow?.minimize())
  ipcMain.on('window-close', () => mainWindow?.close())
  ipcMain.on('window-max', () => {
    if (mainWindow?.isMaximized()) mainWindow.unmaximize()
    else mainWindow?.maximize()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // ── Navigation Guard: prevent renderer from navigating to arbitrary origins ──
  const allowedOrigins = [
    process.env['ELECTRON_RENDERER_URL'] || 'http://localhost:5173',
    'file://'
  ]
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!allowedOrigins.some((origin) => url.startsWith(origin!))) {
      event.preventDefault()
    }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.on('second-instance', (event, commandLine) => {
  if (!event) {
  }
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore()
    mainWindow.focus()
    const url = commandLine.find((arg) => arg.startsWith('arkis://'))
    if (url) {
      mainWindow.webContents.send('oauth-callback', url)
    }
  }
})

function toggleOverlayMode() {
  if (!mainWindow) return

  const primaryDisplay = screen.getPrimaryDisplay()
  const { width, height } = primaryDisplay.workAreaSize

  if (isOverlayMode) {
    mainWindow.setResizable(true)
    mainWindow.setAlwaysOnTop(false)
    mainWindow.setBounds({ width: 950, height: 670 })
    mainWindow.center()
    mainWindow.webContents.send('overlay-mode', false)
  } else {
    const w = 340
    const h = 70
    mainWindow.setBounds({
      width: w,
      height: h,
      x: Math.floor(width / 2 - w / 2),
      y: height - h - 50
    })
    mainWindow.setAlwaysOnTop(true, 'screen-saver')
    mainWindow.setResizable(false)
    mainWindow.webContents.send('overlay-mode', true)
  }
  isOverlayMode = !isOverlayMode
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')

  // ══════════════════════════════════════════════════════════════════════
  // SECURE KEY MANAGEMENT IPC HANDLERS (validated, whitelisted)
  // ══════════════════════════════════════════════════════════════════════

  ipcMain.handle('secure-store-key', async (_, { keyName, value }) => {
    try {
      // ── Strict whitelist validation ──
      if (!ALLOWED_KEY_NAMES.includes(keyName as AllowedKeyName)) {
        return { success: false, error: `Invalid key type: ${keyName}` }
      }
      if (typeof value !== 'string' || value.trim().length < 10) {
        return { success: false, error: 'Invalid key format (too short or wrong type)' }
      }

      SecureStorage.setKey(keyName as AllowedKeyName, value.trim())
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  })

  ipcMain.handle('secure-delete-key', async (_, keyName) => {
    if (!ALLOWED_KEY_NAMES.includes(keyName as AllowedKeyName)) {
      return { success: false, error: `Invalid key type: ${keyName}` }
    }
    SecureStorage.deleteKey(keyName as AllowedKeyName)
    return { success: true }
  })

  ipcMain.handle('secure-get-provider-status', async () => {
    // Returns { gemini: true/false, groq: true/false, ... }
    // NEVER returns actual key values
    return SecureStorage.getProviderStatus()
  })

  // ── Legacy compatibility: old handler name used by ScreenPeeler/PhantomControl ──
  ipcMain.handle('secure-get-keys', async () => {
    const geminiKey = SecureStorage.getKey('gemini')
    const groqKey = SecureStorage.getKey('groq')
    if (!geminiKey && !groqKey) return null
    return { geminiKey, groqKey }
  })

  ipcMain.handle('check-keys-exist', () => {
    return !!SecureStorage.getKey('gemini') || !!SecureStorage.getKey('groq')
  })

  // ══════════════════════════════════════════════════════════════════════
  // SECURE REFRESH TOKEN HANDLERS (for OAuth session persistence)
  // ══════════════════════════════════════════════════════════════════════

  const REFRESH_TOKEN_STORE_KEY = 'refresh_token'

  ipcMain.handle('secure-set-refresh-token', async (_, token: string) => {
    if (typeof token !== 'string' || token.trim().length < 10) return
    // Store using a special prefix to avoid collision with API keys
    const { safeStorage: safeStor } = await import('electron')
    const Store = (await import('electron-store')).default
    const store = new Store()
    const { createHash } = await import('crypto')
    const storeKey =
      'rt_' + createHash('sha256').update('arkis_refresh_token').digest('hex').slice(0, 16)

    if (safeStor.isEncryptionAvailable()) {
      const encrypted = safeStor.encryptString(token.trim())
      store.set(storeKey, encrypted.toString('base64'))
    } else {
      store.set(storeKey, Buffer.from(token.trim()).toString('base64'))
    }
  })

  ipcMain.handle('secure-get-refresh-token', async () => {
    const { safeStorage: safeStor } = await import('electron')
    const Store = (await import('electron-store')).default
    const store = new Store()
    const { createHash } = await import('crypto')
    const storeKey =
      'rt_' + createHash('sha256').update('arkis_refresh_token').digest('hex').slice(0, 16)

    const data = store.get(storeKey) as string | undefined
    if (!data) return null

    try {
      if (safeStor.isEncryptionAvailable()) {
        return safeStor.decryptString(Buffer.from(data, 'base64'))
      }
      return Buffer.from(data, 'base64').toString('utf8')
    } catch {
      return null
    }
  })

  ipcMain.handle('secure-clear-refresh-token', async () => {
    const Store = (await import('electron-store')).default
    const store = new Store()
    const { createHash } = await import('crypto')
    const storeKey =
      'rt_' + createHash('sha256').update('arkis_refresh_token').digest('hex').slice(0, 16)
    store.delete(storeKey)
  })

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  app.on('open-url', (event, url) => {
    event.preventDefault()
    if (mainWindow && url.startsWith('arkis://')) {
      mainWindow.webContents.send('oauth-callback', url)
    }
  })

  registerLockSystem()
  registerSecurityVault()
  registerPhantomKeyboard()
  registerScreenPeeler()
  registerDropZoneControl(ipcMain)
  registerWorkflowManager()
  registerWebsiteBuilder()
  registerWidgetMaker()
  registerDeepResearch({ ipcMain })
  registerOracle({ ipcMain })
  registerWormhole({ ipcMain })
  registerPermanentMemory({ ipcMain, app })
  registerTelekinesis({ ipcMain })
  registerArkisCoder({ ipcMain, app })
  registerRealityHacker(ipcMain)
  registerAdbHandlers(ipcMain)
  registerLocationHandlers(ipcMain)
  registerGmailHandlers(ipcMain)
  registerGalleryHandlers(ipcMain)
  registerterminalControl(ipcMain)
  registerGhostControl(ipcMain)
  registerWebAgent(ipcMain)
  registerNotesHandlers(ipcMain)
  registerAppLauncher(ipcMain)
  registerDirLoader(ipcMain)
  registerFileOpen(ipcMain)
  registerFileSearch(ipcMain)
  registerFileRead(ipcMain)
  registerFileWrite(ipcMain)
  registerFileOps(ipcMain)
  registerFileScanner(ipcMain)
  registerSystemHandlers(ipcMain)
  registerIpcHandlers({ ipcMain, app })

  ipcMain.handle('get-screen-source', async () => {
    const sources = await desktopCapturer.getSources({ types: ['screen'] })
    return sources[0]?.id
  })

  registerBrainHandlers()
  initializeBrain()
    .then(() => {
      console.log('[Brain] Phase 1 initialized successfully')
    })
    .catch((err) => {
      console.error('[Brain] Initialization error:', err)
    })

  createWindow()

  globalShortcut.register('CommandOrControl+Shift+I', () => toggleOverlayMode())
  ipcMain.on('toggle-overlay', () => toggleOverlayMode())

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
