import { useEffect, useState } from 'react'
import { fetchProgrammes } from '../services/api'
import { mapProgrammesToCategories } from '../utils/mapProgrammes'

let sharedProgrammes = null
let sharedError = null
let sharedPromise = null
const listeners = new Set()

function notify(next) {
  listeners.forEach((listener) => listener(next))
}

function loadProgrammes() {
  if (sharedProgrammes) {
    return Promise.resolve(sharedProgrammes)
  }

  if (sharedPromise) return sharedPromise

  sharedPromise = fetchProgrammes()
    .then((rows) => {
      sharedProgrammes = mapProgrammesToCategories(rows)
      sharedError = null
      notify({ programmes: sharedProgrammes, loading: false, error: null })
      return sharedProgrammes
    })
    .catch((err) => {
      sharedError = err.message || 'Unable to load programmes'
      sharedProgrammes = null
      notify({ programmes: [], loading: false, error: sharedError })
      throw err
    })
    .finally(() => {
      sharedPromise = null
    })

  return sharedPromise
}

export function useProgrammes() {
  const [state, setState] = useState(() => ({
    programmes: sharedProgrammes || [],
    loading: !sharedProgrammes,
    error: sharedError,
  }))

  useEffect(() => {
    listeners.add(setState)

    if (sharedProgrammes) {
      setState({ programmes: sharedProgrammes, loading: false, error: null })
    } else {
      setState((prev) => ({ ...prev, loading: true }))
      loadProgrammes().catch(() => {})
    }

    return () => {
      listeners.delete(setState)
    }
  }, [])

  return state
}
