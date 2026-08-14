import { Link } from 'react-router-dom'
import lessons from '../data/lessons.json'
import { getProgress, track } from '../track.js'
import { useEffect } from 'react'

export default function Home() {
  const progress = getProgress()
  useEffect(() => { track('home_view') }, [])
  const doneCount = lessons.filter(l => progress[l.num]).length
  return (
    <>
      <div className="topbar">
        <div>
          <div className="brand">Science <span>Mastery Lab</span></div>
          <div className="sub">Jacob Vandercook · Grade 5 Science</div>
        </div>
        <div className="sub">{doneCount}/{lessons.length} lessons complete</div>
      </div>
      <div className="wrap">
        <div className="hero">
          <h1>Welcome back, Jacob.</h1>
          <p>This is your personal training ground for the next science test. Every lesson below targets something specific from your past tests — work through them in order, take the practice questions, and beat the score bar.</p>
          <div className="goal">Goal: score 90% or higher</div>
        </div>
        <div className="lesson-grid">
          {lessons.map(l => (
            <Link to={'/lesson/' + l.num} key={l.num}>
              <div className="lesson-card">
                <div className="n">{l.num}</div>
                <div className="t">
                  <div className="title">{l.title}</div>
                  <span className={'tag' + (l.tag === 'Refresh' ? ' refresh' : '')}>{l.tag}</span>
                </div>
                {progress[l.num] && <div className="done">{progress[l.num].score}/{progress[l.num].total} ✓</div>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
