import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import HangmanCanvas from '../components/HangmanCanvas.jsx'
import ScoreHistory from '../components/ScoreHistory.jsx'
import { fetchDefinition } from '../game/dictionary.js'
import { saveRecord } from '../game/history.js'
import { guessLetter, guessWord, newRound, score } from '../game/rules.js'
import { randomWord } from '../game/words.js'

export default function Game() {
  const { username, logout } = useAuth()
  const [game, setGame] = useState(() => newRound(randomWord()))
  const [hint, setHint] = useState({ state: 'loading', text: '' })
  const [letter, setLetter] = useState('')
  const [word, setWord] = useState('')
  const [history, setHistory] = useState([])
  const over = game.status !== 'playing'

  useEffect(() => {
    const controller = new AbortController()
    setHint({ state: 'loading', text: '' })
    fetchDefinition(game.word, controller.signal)
      .then((text) => setHint({ state: 'ready', text }))
      .catch(() => {
        if (!controller.signal.aborted) setHint({ state: 'error', text: '' })
      })
    return () => controller.abort() // ignore a late reply for an old word
  }, [game.id, game.word])

  useEffect(() => {
    if (!over) return
    setHistory(saveRecord({
      id: game.id,
      username,
      word: game.word,
      score: score(game),
      totalAttempts: game.total,
      incorrectAttempts: game.incorrect,
    }))
  }, [over, game, username])

  const startRound = useCallback(() => {
    setGame((current) => newRound(randomWord(current.word)))
    setHint({ state: 'loading', text: '' })
    setLetter('')
    setWord('')
  }, [])

  function submitLetter(event) {
    event.preventDefault()
    setGame((current) => guessLetter(current, letter))
    setLetter('')
  }

  function submitWord(event) {
    event.preventDefault()
    setGame((current) => guessWord(current, word))
    setWord('')
  }

  const locked = over || hint.state === 'loading'

  return (
    <main className="panel">
      <div className="top">
        <HangmanCanvas incorrect={game.incorrect} />
        <div className="hint" aria-live="polite">
          {hint.state === 'loading' && <p>Loading hint...</p>}
          {hint.state === 'ready' && <p>Hint: {hint.text}</p>}
          {hint.state === 'none' && <p>Playing without a hint.</p>}
          {hint.state === 'error' && (
            <>
              <p>Sorry, the definition could not be loaded.</p>
              <button onClick={startRound}>Try another word</button>{' '}
              <button onClick={() => setHint({ state: 'none', text: '' })}>Play without hint</button>
            </>
          )}
        </div>
      </div>
      <hr />

      <div className="row">
        <span>Word</span>
        <div className="boxes">
          {[...game.word].map((char, i) => (
            <span className="box" key={i}>{over || game.used.includes(char) ? char : ''}</span>
          ))}
        </div>
      </div>

      <form className="row" onSubmit={submitLetter}>
        <label htmlFor="letter">Guess Character</label>
        <input id="letter" className="box" maxLength="1" autoComplete="off" disabled={locked}
          value={letter} onChange={(e) => setLetter(e.target.value)} />
        <button type="submit" disabled={locked}>Guess</button>
      </form>

      <form className="row" onSubmit={submitWord}>
        <label htmlFor="word">Guess Word</label>
        <input id="word" autoComplete="off" disabled={locked}
          value={word} onChange={(e) => setWord(e.target.value)} />
        <button type="submit" disabled={locked}>Guess</button>
      </form>

      <div className="row">
        <span>Used</span>
        <span>{game.used.join(', ')}</span>
      </div>

      <div className="logout">
        <span>Player: {username}</span>
        <button onClick={logout}>Logout</button>
      </div>
      <hr />

      {over && (
        <div className="result">
          <h1 className={game.status}>{game.status === 'won' ? 'You Win' : 'You Lose'}</h1>
          <p>The word was <strong>{game.word}</strong>. Score: {score(game)}</p>
          <button className="again" onClick={startRound}>Play Again</button>
          <ScoreHistory records={history} />
        </div>
      )}
    </main>
  )
}
