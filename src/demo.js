// Live demo: stands in for the upload server. PDFs are kept in the visitor's own
// browser (IndexedDB) and are never sent anywhere.
import axios from 'axios'

const open = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open('pdf-upload-demo', 1)
    request.onupgradeneeded = () =>
      request.result.createObjectStore('files', { keyPath: 'id', autoIncrement: true })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })

const run = async (mode, action) => {
  const db = await open()
  return new Promise((resolve, reject) => {
    const request = action(db.transaction('files', mode).objectStore('files'))
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  }).finally(() => db.close())
}

export const listFiles = () => run('readonly', (files) => files.getAll())
export const removeFile = (id) => run('readwrite', (files) => files.delete(id))

const reply = (config, data, status = 200) => ({ data, status, statusText: '', headers: {}, config })

axios.defaults.adapter = async (config) => {
  const title = config.data.get('title')
  const file = config.data.get('file')
  const isPdf = (await file.slice(0, 5).text()) === '%PDF-'
  if (!isPdf) throw new Error('Not a PDF file')
  await run('readwrite', (files) => files.add({ title, file }))
  return reply(config, { message: 'PDF Uploaded Successfully' })
}

/** A small line at the bottom of the page that says how this copy works. */
export function showNote(text) {
  const note = document.createElement('p')
  note.textContent = text
  note.style.cssText =
    'position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:50;margin:0;padding:8px 14px;width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;border-radius:8px;background:#0b0c10;color:#fff;font:14px/1.4 system-ui,sans-serif;text-align:center;pointer-events:none'
  document.body.append(note)
}

showNote('Demo: your PDFs are saved only in this browser.')
