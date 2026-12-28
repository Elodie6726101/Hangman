const KEY = 'hangman.history'

export function loadHistory() {
  try {
    const records = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(records) ? records : []
  } catch {
    return []
  }
}

// Saving the same round twice has no effect, so each round gives exactly one record.
export function saveRecord(record) {
  const history = loadHistory()
  if (history.some((r) => r.id === record.id)) return history
  const next = [...history, record]
  localStorage.setItem(KEY, JSON.stringify(next))
  return next
}
