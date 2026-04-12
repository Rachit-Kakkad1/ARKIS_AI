/**
 * Semantic Search API
 * ====================
 * Keys are resolved internally by the Electron main process.
 */

export const runIndexDirectory = async (folderPath: string) => {
  try {
    window.dispatchEvent(
      new CustomEvent('semantic-start', { detail: { mode: 'Index', target: folderPath } })
    )
    const result = await window.electron.ipcRenderer.invoke('index-folder', folderPath)
    window.dispatchEvent(
      new CustomEvent('semantic-done', { detail: { success: !result.includes('❌'), result } })
    )
    return result
  } catch (err) {
    window.dispatchEvent(new CustomEvent('semantic-done', { detail: { success: false } }))
    return `Error: ${err}`
  }
}

export const runSmartSearch = async (query: string) => {
  try {
    window.dispatchEvent(
      new CustomEvent('semantic-start', { detail: { mode: 'Search', target: query } })
    )

    // Key is resolved by the main process from SecureStorage
    const result = await window.electron.ipcRenderer.invoke('search-files', { query })

    window.dispatchEvent(
      new CustomEvent('semantic-done', { detail: { success: !result.includes('❌'), result } })
    )
    return result
  } catch (err) {
    window.dispatchEvent(new CustomEvent('semantic-done', { detail: { success: false } }))
    return `Error: ${err}`
  }
}
