export const MAX_INCORRECT = 6

export function newRound(word) {
  return { id: crypto.randomUUID(), word, used: [], total: 0, incorrect: 0, status: 'playing', bonus: 0 }
}

const allRevealed = (word, used) => [...word].every((letter) => used.includes(letter))

export function guessLetter(game, input) {
  const letter = input.trim().toLowerCase()
  if (game.status !== 'playing' || !/^[a-z]$/.test(letter) || game.used.includes(letter)) return game

  const used = [...game.used, letter]
  const incorrect = game.incorrect + (game.word.includes(letter) ? 0 : 1)
  let status = 'playing'
  if (allRevealed(game.word, used)) status = 'won'
  else if (incorrect >= MAX_INCORRECT) status = 'lost'
  return { ...game, used, total: game.total + 1, incorrect, status }
}

export function guessWord(game, input) {
  const guess = input.trim().toLowerCase()
  if (game.status !== 'playing' || !/^[a-z]+$/.test(guess)) return game

  const total = game.total + 1
  if (guess === game.word) {
    // Bonus for every position that was still hidden.
    const hidden = [...game.word].filter((letter) => !game.used.includes(letter)).length
    return { ...game, total, status: 'won', bonus: hidden * 10 }
  }
  const incorrect = game.incorrect + 1
  return { ...game, total, incorrect, status: incorrect >= MAX_INCORRECT ? 'lost' : 'playing' }
}

// Win: 100, +10 per letter solved by a word guess, -10 per wrong guess, -2 per other guess.
// Loss: 0.
export function score({ status, total, incorrect, bonus }) {
  if (status !== 'won') return 0
  return Math.max(0, 100 + bonus - incorrect * 10 - (total - incorrect) * 2)
}
