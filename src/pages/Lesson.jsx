import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import lessons from '../data/lessons.json'
import { track, setLessonResult } from '../track.js'

export default function Lesson() {
  const { num } = useParams()
  const lesson = lessons.find(l => l.num === Number(num))
  const navigate = useNavigate()
  const [phase, setPhase] = useState('learn')
  const [qi, setQi] = useState(0)
  const [picked, setPicked] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
    setPhase('learn'); setQi(0); setPicked(null); setSubmitted(false); setScore(0)
    if (lesson) track('lesson_view', { lesson: lesson.num, title: lesson.title })
  }, [num])

  if (!lesson) return <div className="wrap"><p>Lesson not found.</p><Link to="/">Back home</Link></div>
  const qs = lesson.questions
  const q = qs[qi]

  function submit() {
    if (picked == null) return
    setSubmitted(true)
    const ok = picked === q.correct
    if (ok) setScore(s => s + 1)
    track('answer', { lesson: lesson.num, q: qi + 1, picked, correct: q.correct, ok })
  }
  function next() {
    if (qi + 1 < qs.length) { setQi(qi + 1); setPicked(null); setSubmitted(false); window.scrollTo(0, 0) }
    else {
      const finalScore = score
      setLessonResult(lesson.num, finalScore, qs.length)
      track('lesson_done', { lesson: lesson.num, score: finalScore, total: qs.length })
      setPhase('done'); window.scrollTo(0, 0)
    }
  }

  return (
    <>
      <div className="topbar">
        <div>
          <div className="brand">Science <span>Mastery Lab</span></div>
          <div className="sub">Jacob Vandercook · Grade 5 Science</div>
        </div>
        <Link to="/" className="sub">All lessons</Link>
      </div>
      <div className="wrap">
        <div className="crumb">Lesson {lesson.num} of {lessons.length} · {lesson.tag}</div>
        <h1 style={{ marginBottom: 16 }}>{lesson.title}</h1>

        {phase === 'learn' && (
          <>
            <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
            <button className="btn" onClick={() => { setPhase('quiz'); track('quiz_start', { lesson: lesson.num }); window.scrollTo(0, 0) }}>
              Start the practice questions
            </button>
          </>
        )}

        {phase === 'quiz' && (
          <>
            <div className="progressbar"><div style={{ width: ((qi) / qs.length * 100) + '%' }} /></div>
            <div className="quiz-q">
              <div className="stem" dangerouslySetInnerHTML={{ __html: 'Question ' + (qi + 1) + ' of ' + qs.length + ' — ' + q.stem }} />
              {Object.entries(q.choices).map(([k, v]) => {
                let cls = 'choice'
                if (!submitted && picked === k) cls += ' selected'
                if (submitted && k === q.correct) cls += ' correct'
                if (submitted && picked === k && k !== q.correct) cls += ' wrong'
                return (
                  <button key={k} className={cls} disabled={submitted} onClick={() => setPicked(k)}>
                    <b>{k.toUpperCase()}.</b> <span dangerouslySetInnerHTML={{ __html: v }} />
                  </button>
                )
              })}
              {!submitted && <button className="btn" style={{ marginTop: 10 }} disabled={picked == null} onClick={submit}>Check my answer</button>}
              {submitted && (
                <>
                  {picked === q.correct
                    ? <div className="feedback good" dangerouslySetInnerHTML={{ __html: q.explain }} />
                    : <>
                        <div className="feedback bad" dangerouslySetInnerHTML={{ __html: '<strong>Not quite.</strong> ' + (q.distractor_feedback[picked] || '') }} />
                        <div className="feedback good" dangerouslySetInnerHTML={{ __html: q.explain }} />
                      </>}
                  <button className="btn" style={{ marginTop: 12 }} onClick={next}>
                    {qi + 1 < qs.length ? 'Next question' : 'See my score'}
                  </button>
                </>
              )}
            </div>
          </>
        )}

        {phase === 'done' && (
          <div className="scorebox">
            <div className="big">{score}/{qs.length}</div>
            <p style={{ margin: '8px 0 18px' }}>
              {score === qs.length ? 'Perfect — this concept is locked in.' :
               score >= 4 ? 'Strong work. Review the feedback on the one you missed and move on.' :
               'Worth one more pass. Reread the lesson above, then retake the questions.'}
            </p>
            <button className="btn ghost" style={{ marginRight: 10 }} onClick={() => { setPhase('learn'); setQi(0); setPicked(null); setSubmitted(false); setScore(0) }}>Review this lesson</button>
            {lesson.num < lessons.length
              ? <button className="btn" onClick={() => navigate('/lesson/' + (lesson.num + 1))}>Next lesson</button>
              : <button className="btn" onClick={() => navigate('/complete')}>Finish</button>}
          </div>
        )}
      </div>
    </>
  )
}
