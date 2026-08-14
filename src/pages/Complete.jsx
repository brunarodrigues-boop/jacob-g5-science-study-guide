import { Link } from 'react-router-dom'
import lessons from '../data/lessons.json'
import { getProgress, track } from '../track.js'
import { useEffect } from 'react'

export default function Complete() {
  const progress = getProgress()
  useEffect(() => { track('complete_view') }, [])
  const total = lessons.reduce((a, l) => a + (progress[l.num]?.total || 0), 0)
  const score = lessons.reduce((a, l) => a + (progress[l.num]?.score || 0), 0)
  return (
    <>
      <div className="topbar">
        <div className="brand">Science <span>Mastery Lab</span></div>
        <Link to="/" className="sub">All lessons</Link>
      </div>
      <div className="wrap">
        <div className="scorebox">
          <div className="big">{total ? Math.round(score / total * 100) : 0}%</div>
          <p style={{ margin: '8px 0 4px' }}>Overall practice accuracy across all lessons.</p>
          <p style={{ color: '#6b7280', fontSize: '.9rem', marginBottom: 18 }}>Remember the bar for the real test: 90%. Any lesson under 5/5 is worth a second pass.</p>
          <Link to="/"><button className="btn">Back to lessons</button></Link>
        </div>
      </div>
    </>
  )
}
