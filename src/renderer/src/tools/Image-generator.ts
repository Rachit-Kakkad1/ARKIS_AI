/**
 * Image Generation Tool
 * ======================
 * API key is resolved by the Electron main process via SecureStorage.
 * The renderer dispatches events for UI feedback but never touches raw keys.
 */

export const handleImageGeneration = async (prompt: string) => {
  const loadingEvent = new CustomEvent('image-gen', {
    detail: { prompt: prompt, loading: true, url: '' }
  })
  window.dispatchEvent(loadingEvent)

  try {
    // Invoke the main process which has access to the HuggingFace key
    const result = await window.electron.ipcRenderer.invoke('generate-image', { prompt })

    if (!result.success) {
      throw new Error(result.error || 'Image generation failed')
    }

    const successEvent = new CustomEvent('image-gen', {
      detail: {
        url: result.url,
        prompt: prompt,
        loading: false,
        error: false
      }
    })
    window.dispatchEvent(successEvent)

    return `Visual generated successfully using FLUX.`
  } catch (e: any) {
    let errorMessage = e.message

    if (errorMessage.includes('503') || errorMessage.includes('loading')) {
      errorMessage = 'Model is warming up (Free Tier). Please try again in 20 seconds.'
    }

    const errorEvent = new CustomEvent('image-gen', {
      detail: {
        url: '',
        prompt: prompt,
        loading: false,
        error: true,
        errorMessage: errorMessage
      }
    })
    window.dispatchEvent(errorEvent)

    return `Generation failed: ${errorMessage}`
  }
}
