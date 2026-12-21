import { useState } from "react";
import { Brand, default as SiteHeader } from "../components/SiteHeader.jsx";
import { createWhatsAppUrl } from "../config/site.js";
import { exerciseBank, exerciseLevels, exerciseSubjects } from "../data/exercises.js";

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PlaygroundPage() {
  const [levelId, setLevelId] = useState("basic");
  const [subjectId, setSubjectId] = useState("mathematics");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [score, setScore] = useState(0);

  const questions = exerciseBank[levelId][subjectId];
  const question = questions[questionIndex];
  const level = exerciseLevels.find((item) => item.id === levelId);
  const subject = exerciseSubjects.find((item) => item.id === subjectId);
  const progress = ((questionIndex + 1) / questions.length) * 100;

  const resetQuestion = () => {
    setAnswer("");
    setFeedback(null);
    setShowHint(false);
    setShowSolution(false);
  };

  const selectLevel = (id) => {
    setLevelId(id);
    setQuestionIndex(0);
    resetQuestion();
  };

  const selectSubject = (id) => {
    setSubjectId(id);
    setQuestionIndex(0);
    resetQuestion();
  };

  const checkAnswer = (event) => {
    event.preventDefault();
    if (feedback || answer.trim() === "") return;

    const numericAnswer = Number(answer);
    const isCorrect = Math.abs(numericAnswer - question.answer) <= 0.001;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setScore((currentScore) => currentScore + 1);
  };

  const nextQuestion = () => {
    if (!feedback) return;
    setQuestionIndex((currentIndex) => (currentIndex + 1) % questions.length);
    resetQuestion();
  };

  return (
    <>
      <a className="skip-link" href="#playground-main">Skip to content</a>
      <SiteHeader isPlayground />
      <main id="playground-main" className="playground-page">
        <section className="playground-hero section-wrap">
          <div className="playground-hero-copy">
            <span className="eyebrow"><span className="eyebrow-line" /> THE KAFMATHS PLAYGROUND</span>
            <h1>Think it through.<br /><em>See it differently.</em></h1>
            <p>Pick your level, try a question, then explore a clear solution—and a fresh way to think about it.</p>
            <a className="playground-start-link" href="#practice">Choose a challenge <span aria-hidden="true">↓</span></a>
          </div>
          <div className="playground-hero-art" aria-hidden="true">
            <span className="playground-art-symbol">∑</span>
            <span className="playground-art-note">Curiosity<br />does the math.</span>
            <span className="playground-art-doodle">?</span>
            <span className="playground-art-point point-one" />
            <span className="playground-art-point point-two" />
          </div>
        </section>

        <section className="playground-practice section-wrap" id="practice">
          <aside className="practice-sidebar">
            <div className="selector-heading">
              <span className="eyebrow"><span className="eyebrow-line" /> YOUR STARTING POINT</span>
              <h2>Choose a level</h2>
              <p>Start where the work feels right for you.</p>
            </div>
            <div className="level-options" role="group" aria-label="Choose a student level">
              {exerciseLevels.map((item, index) => (
                <button
                  className={`level-option${levelId === item.id ? " is-selected" : ""}`}
                  type="button"
                  key={item.id}
                  aria-pressed={levelId === item.id}
                  onClick={() => selectLevel(item.id)}
                >
                  <span className="level-index">0{index + 1}</span>
                  <span className="level-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
                  <span className="level-arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <div className="practice-score">
              <div><span className="score-dot" /><span>Questions solved</span></div>
              <strong>{score}</strong>
              <button type="button" onClick={() => setScore(0)} disabled={score === 0}>Reset score</button>
            </div>
          </aside>

          <section className="exercise-panel" aria-labelledby="exercise-heading">
            <div className="exercise-panel-top">
              <div>
                <span className="eyebrow"><span className="eyebrow-line" /> PICK A SUBJECT</span>
                <div className="subject-options" role="group" aria-label="Choose a subject">
                  {exerciseSubjects.map((item) => (
                    <button
                      className={`subject-option${subjectId === item.id ? " is-selected" : ""}`}
                      type="button"
                      key={item.id}
                      aria-pressed={subjectId === item.id}
                      onClick={() => selectSubject(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="challenge-progress">
                <span>CHALLENGE {questionIndex + 1} / {questions.length}</span>
                <div className="progress-track" role="progressbar" aria-label="Question progress" aria-valuemin="0" aria-valuemax={questions.length} aria-valuenow={questionIndex + 1}>
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>

            <article className="question-card">
              <div className="question-meta">
                <span>{level.label.toUpperCase()} · {subject.label.toUpperCase()}</span>
                <span className="topic-tag">{question.topic}</span>
              </div>
              <h2 id="exercise-heading">Your challenge</h2>
              <p className="question-prompt">{question.prompt}</p>

              <button
                className="hint-toggle"
                type="button"
                aria-expanded={showHint}
                onClick={() => setShowHint((visible) => !visible)}
              >
                <span className="hint-bulb" aria-hidden="true">✳</span>
                {showHint ? "Hide the hint" : "Give me a hint"}
                <span className="hint-toggle-sign" aria-hidden="true">{showHint ? "−" : "+"}</span>
              </button>
              {showHint && <p className="hint-content" id="question-hint">{question.hint}</p>}

              <form className="answer-form" onSubmit={checkAnswer}>
                <label htmlFor="exercise-answer">Your answer</label>
                <div className="answer-input-row">
                  <input
                    id="exercise-answer"
                    type="number"
                    step="any"
                    inputMode="decimal"
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    aria-describedby="answer-instructions"
                    required
                  />
                  {question.unit && <span className="answer-unit">{question.unit}</span>}
                </div>
                <small id="answer-instructions">Enter the number only; units are shown when needed.</small>
                <div className="answer-actions">
                  <button className="button button-lime" type="submit" disabled={Boolean(feedback)}>
                    Check my answer <Arrow />
                  </button>
                  <button className="next-question" type="button" onClick={nextQuestion} disabled={!feedback}>
                    Next question <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>

              {feedback && (
                <div className={`answer-feedback ${feedback}`} role="status" aria-live="polite">
                  <strong>{feedback === "correct" ? "That's it. Nice work!" : "Not quite—and that's part of learning."}</strong>
                  <p>
                    {feedback === "correct"
                      ? "Want to see another way to think about it? Open the worked solution below."
                      : "Try once more, ask for a hint, or follow the worked solution below."}
                  </p>
                  {feedback === "incorrect" && (
                    <button type="button" onClick={() => { setAnswer(""); setFeedback(null); }}>
                      Try again
                    </button>
                  )}
                </div>
              )}

              <div className="solution-control">
                <button
                  className="solution-toggle"
                  type="button"
                  aria-expanded={showSolution}
                  onClick={() => setShowSolution((visible) => !visible)}
                >
                  <span>{showSolution ? "Hide the worked solution" : "Show me a clear solution"}</span>
                  <span aria-hidden="true">{showSolution ? "−" : "+"}</span>
                </button>
                {showSolution && (
                  <div className="solution-content">
                    <span className="eyebrow"><span className="eyebrow-line" /> THE STEP-BY-STEP ROUTE</span>
                    <ol>
                      {question.steps.map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}
                    </ol>
                    <div className="fresh-angle">
                      <span>✳ A fresh angle</span>
                      <p>{question.insight}</p>
                    </div>
                  </div>
                )}
              </div>
            </article>
          </section>
        </section>

        <section className="playground-bottom section-wrap">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> WHEN YOU'RE READY</span>
            <h2>Want a tutor in your corner?</h2>
            <p>Bring the question you got stuck on. We'll work through it together.</p>
          </div>
          <a
            className="button button-dark"
            href={createWhatsAppUrl("Hello KafMaths! I'd like help with a maths or physics question.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Talk to KafMaths <Arrow />
          </a>
        </section>
      </main>
      <footer className="footer">
        <div className="section-wrap footer-inner">
          <Brand homeHref="/" />
          <p>Make sense of maths. Make room for what's next.</p>
          <a href="/">Back to KafMaths</a>
          <span className="copyright">© {new Date().getFullYear()} KafMaths</span>
        </div>
      </footer>
    </>
  );
}
