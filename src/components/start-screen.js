import { createElements } from '../utils/dom.js'

export const StartScreen = (onStart) =>
  createElements(
    'section',
    { className: 'card start-screen' },
    createElements('p', { className: 'eyebrow' }, 'El clásico duelo'),
    createElements('h1', {}, 'Piedra, Papel o Tijera'),
    createElements('p', { className: 'subtitle' }, 'El primero que llegue a 3 puntos gana la partida.'),
    createElements('div', { className: 'hero-icons', 'aria-hidden': 'true' }, '✊  ✋  ✌️'),
    createElements('button', { className: 'primary-button', type: 'button', onClick: onStart }, 'Comenzar'),
  )
