import { SCREENS, STORAGE_KEY } from '../config/constants.js'

const initialState = {
  screen: SCREENS.START,
  playerScore: 0,
  cpuScore: 0,
  playerChoice: null,
  cpuChoice: null,
  message: 'Elige una opción para comenzar.',
}

export const createGameStore = () => {
  let state = { ...initialState }

  const getState = () => ({ ...state })

  const setState = (changes) => {
    state = { ...state, ...changes }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return getState()
  }

  const reset = () => {
    state = { ...initialState, screen: SCREENS.GAME }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return getState()
  }

  const load = () => {
    try {
      const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY))
      if (savedState && typeof savedState === 'object') {
        state = { ...initialState, ...savedState }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
    return getState()
  }

  return { getState, setState, reset, load }
}
