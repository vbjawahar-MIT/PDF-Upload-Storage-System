import { removeFile } from './demo.js'

function openFile(file) {
  const url = URL.createObjectURL(file)
  window.open(url, '_blank')
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

/** The PDFs saved so far, to open or remove. */
export default function SavedFiles({ files, onChange }) {
  if (files.length === 0) return null

  return (
    <ul className="saved">
      {files.map(({ id, title, file }) => (
        <li key={id}>
          <button type="button" onClick={() => openFile(file)}>{title}</button>
          <button type="button" aria-label={`Remove ${title}`} onClick={() => removeFile(id).then(onChange)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  )
}
