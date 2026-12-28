export default function ScoreHistory({ records }) {
  return (
    <section>
      <h2>Score History</h2>
      <table>
        <thead>
          <tr><th>Player</th><th>Word</th><th>Score</th><th>Attempts</th><th>Incorrect</th></tr>
        </thead>
        <tbody>
          {[...records].reverse().map((r) => (
            <tr key={r.id}>
              <td>{r.username}</td><td>{r.word}</td><td>{r.score}</td>
              <td>{r.totalAttempts}</td><td>{r.incorrectAttempts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
