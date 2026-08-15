export const getRandomChoice = (choices) => {
  const values = Object.values(choices)
  return values[Math.floor(Math.random() * values.length)]
}

export const evaluateRound = (playerChoice, cpuChoice) => {
  if (playerChoice.id === cpuChoice.id) return 'DRAW'

  const playerWins =
    (playerChoice.id === 'ROCK' && cpuChoice.id === 'SCISSORS') ||
    (playerChoice.id === 'PAPER' && cpuChoice.id === 'ROCK') ||
    (playerChoice.id === 'SCISSORS' && cpuChoice.id === 'PAPER')

  return playerWins ? 'PLAYER' : 'CPU'
}
