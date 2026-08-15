import { createElements } from '../utils/dom.js'

export const GameOverScreen = (state, onPlayAgain, onExit) => {
  const playerWon = state.playerScore > state.cpuScore

  return createElements(
    'section',
    { className: 'card game-over-screen' },
    createElements('div', { className: 'result-icon', 'aria-hidden': 'true' }, playerWon ? '🏆' : '🤖'),
    createElements('h1', {}, playerWon ? '¡Ganaste!' : 'La CPU ganó'),
    createElements('p', { className: 'subtitle' }, `Resultado final: ${state.playerScore} - ${state.cpuScore}`),
    createElements('button', { className: 'primary-button', type: 'button', onClick: onPlayAgain }, 'Jugar de nuevo'),
    createElements('button', { className: 'text-button', type: 'button', onClick: onExit }, 'Volver al inicio'),
  )
}
