import { loadLevel } from '../game/content/loadLevel'
import { EmptyBoard } from '../features/play/EmptyBoard'

const foundationLevel = loadLevel('equal-groups-1')

export function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Model Builder</p>
        <h1>Build the picture. Discover the maths.</h1>
        <p className="intro">
          Sprint 0 foundation is in place. The first guided lesson is loaded
          from data and ready for interaction work in Sprint 1.
        </p>
      </header>
      <EmptyBoard level={foundationLevel} />
    </main>
  )
}
