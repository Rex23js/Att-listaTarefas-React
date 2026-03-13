import { useEffect, useState } from 'react'

function readStorageValue(storageKey, initialValue) {
  const fallbackValue =
    typeof initialValue === 'function' ? initialValue() : initialValue

  if (typeof window === 'undefined') {
    return fallbackValue
  }

  try {
    const storedValue = window.localStorage.getItem(storageKey)
    return storedValue ? JSON.parse(storedValue) : fallbackValue
  } catch {
    return fallbackValue
  }
}

export function useLocalStorage(storageKey, initialValue) {
  const [storedValue, setStoredValue] = useState(() =>
    readStorageValue(storageKey, initialValue),
  )

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(storedValue))
  }, [storageKey, storedValue])

  return [storedValue, setStoredValue]
}
