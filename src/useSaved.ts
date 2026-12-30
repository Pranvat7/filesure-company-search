import { useEffect, useState } from 'react'

const key = 'filesure.saved.v1'

function readSaved(): Set<string> {
  try {
    const values = JSON.parse(localStorage.getItem(key) || '[]')
    if (Array.isArray(values)) return new Set(values.filter(value => typeof value === 'string'))
  } catch {
    // Private browsing may deny access. Saving still works during the session.
  }
  return new Set()
}

export function useSaved() {
  const [saved, setSaved] = useState(readSaved)
  const [temporary, setTemporary] = useState(false)

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) setSaved(readSaved())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function toggle(cin: string) {
    const next = new Set(saved)
    if (next.has(cin)) next.delete(cin)
    else next.add(cin)
    setSaved(next)
    try {
      localStorage.setItem(key, JSON.stringify([...next]))
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }
  return { saved, temporary, toggle }
}
