import { CHOICES } from '../config/constants.js'
import { createElements } from '../utils/dom.js'
import { ChoiceButton } from './choice-button.js'

const Pick = (label, choice) =>
  createElements(
    'div',
    { className: 'pick' },
    createElements('span', { className: 'pick-label' }, label),
    createElements('strong', { className: 'pick-value' }, choice ? `${choice.icon} ${choice.name}` : '—'),
  )

export const GameScreen = (state, onChoose, onReset, onExit) =>
  createElements(
    'section',
    { className: 'card game-screen' },
    createElements('h1', {}, 'Piedra, Papel o Tijera'),
    createElements(
      'div',
      { className: 'scoreboard', 'aria-label': 'Marcador' },
      createElements('div', {}, createElements('span', {}, 'Tú'), createElements('strong', {}, state.playerScore)),
      createElements('span', { className: 'score-separator' }, ':'),
      createElements('div', {}, createElements('span', {}, 'CPU'), createElements('strong', {}, state.cpuScore)),
    ),
    createElements('p', { className: 'message', 'aria-live': 'polite' }, state.message),
    createElements('div', { className: 'picks' }, Pick('Tu elección', state.playerChoice), Pick('CPU', state.cpuChoice)),
    createElements(
      'div',
      { className: 'choices' },
      Object.values(CHOICES).map((choice) => ChoiceButton(choice, onChoose)),
    ),
    createElements(
      'div',
      { className: 'actions' },
      createElements('button', { className: 'secondary-button', type: 'button', onClick: onReset }, 'Reiniciar'),
      createElements('button', { className: 'text-button', type: 'button', onClick: onExit }, 'Salir'),
    ),
  )
