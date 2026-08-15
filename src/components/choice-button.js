import { createElements } from '../utils/dom.js'

export const ChoiceButton = (choice, onChoose) =>
  createElements(
    'button',
    {
      className: 'choice-button',
      type: 'button',
      onClick: () => onChoose(choice),
      'aria-label': `Elegir ${choice.name}`,
    },
    createElements('span', { className: 'choice-icon', 'aria-hidden': 'true' }, choice.icon),
    createElements('span', { className: 'choice-name' }, choice.name),
  )
