import { SCREENS, CHOICES, WINNING_SCORE } from './config/constants.js'
import { StartScreen } from './components/start-screen.js'
import { GameScreen } from './components/game-screen.js'
import { GameOverScreen } from './components/game-over-screen.js'
import { createGameStore } from './store/game-store.js'
import { evaluateRound, getRandomChoice } from './utils/game.js'

const root = document.getElementById('root')
const store = createGameStore()

const render = () => {
  const state = store.getState()
  root.replaceChildren()

  if (state.screen === SCREENS.START || state.screen === SCREENS.MENU) {
    root.appendChild(StartScreen(startGame))
  } else if (state.screen === SCREENS.GAME) {
    root.appendChild(GameScreen(state, playRound, resetGame, exitGame))
  } else {
    root.appendChild(GameOverScreen(state, resetGame, exitGame))
  }
}

const startGame = () => {
  store.setState({ screen: SCREENS.GAME })
  render()
}

const playRound = (playerChoice) => {
  const cpuChoice = getRandomChoice(CHOICES)
  const result = evaluateRound(playerChoice, cpuChoice)
  const current = store.getState()
  let playerScore = current.playerScore
  let cpuScore = current.cpuScore
  let message = '¡Empate! Los dos eligieron lo mismo.'

  if (result === 'PLAYER') {
    playerScore += 1
    message = `${playerChoice.name} gana a ${cpuChoice.name}. ¡Punto para ti!`
  } else if (result === 'CPU') {
    cpuScore += 1
    message = `${cpuChoice.name} gana a ${playerChoice.name}. Punto para la CPU.`
  }

  store.setState({ playerChoice, cpuChoice, playerScore, cpuScore, message })

  if (playerScore >= WINNING_SCORE || cpuScore >= WINNING_SCORE) {
    store.setState({ screen: SCREENS.GAMEOVER })
  }

  render()
}

const resetGame = () => {
  store.reset()
  render()
}

const exitGame = () => {
  store.setState({
    screen: SCREENS.START,
    playerScore: 0,
    cpuScore: 0,
    playerChoice: null,
    cpuChoice: null,
    message: 'Elige una opción para comenzar.',
  })
  render()
}

const savedState = store.load()
if (savedState.screen === SCREENS.GAMEOVER) store.reset()
render()
