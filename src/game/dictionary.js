const API = 'https://api.dictionaryapi.dev/api/v2/entries/en/'

export async function fetchDefinition(word, signal) {
  const response = await fetch(API + encodeURIComponent(word), { signal })
  if (!response.ok) throw new Error(`Lookup failed (${response.status})`)
  const data = await response.json()
  const definition = data?.[0]?.meanings?.[0]?.definitions?.[0]?.definition
  if (!definition) throw new Error('No definition found')
  // Do not let the hint give the answer away.
  return definition.replace(new RegExp(word, 'gi'), '_____')
}
