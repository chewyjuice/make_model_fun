import type { Level } from '../../game/content/levelSchema'

interface EmptyBoardProps {
  level: Level
}

export function EmptyBoard({ level }: EmptyBoardProps) {
  return (
    <section aria-labelledby="board-heading" className="board">
      <div className="board-message">
        <h2 id="board-heading">Your model board</h2>
        <p className="level-title">{level.title}</p>
        <p className="level-prompt">{level.prompt}</p>
        <p className="level-objective">
          <strong>Learning goal:</strong> {level.learningObjective}
        </p>
        <p className="board-status">
          The board is ready. Bar interactions arrive in Sprint 1.
        </p>
      </div>
    </section>
  )
}
