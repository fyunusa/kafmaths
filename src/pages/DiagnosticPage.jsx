import { useState } from "react";
import { Brand, default as SiteHeader } from "../components/SiteHeader.jsx";
import { diagnosticQuestions, levelForDiagnosticScore } from "../data/diagnostic.js";
import { exerciseLevels, exerciseSubjects } from "../data/exercises.js";

export default function DiagnosticPage() {
  const [subjectId, setSubjectId] = useState("mathematics");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);

  const questions = diagnosticQuestions[subjectId];
  const question = questions[questionIndex];
  const subject = exerciseSubjects.find((item) => item.id === subjectId);
  const progress = (Math.min(questionIndex + 1, questions.length) / questions.length) * 100;
  const isComplete = questionIndex >= questions.length;
  const recommendedLevelId = levelForDiagnosticScore(score);
  const recommendedLevel = exerciseLevels.find((item) => item.id === recommendedLevelId);

  const selectSubject = (id) => {
    setSubjectId(id);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setScore(0);
  };

  const checkAnswer = () => {
    if (selectedAnswer === null || feedback) return;
    const isCorrect = selectedAnswer === question.answer;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setScore((currentScore) => currentScore + 1);
  };

  const nextQuestion = () => {
    if (!feedback) return;
    setQuestionIndex((currentIndex) => currentIndex + 1);
    setSelectedAnswer(null);
    setFeedback(null);
  };

  const restart = () => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setScore(0);
  };

  return (
    <>
      <a className="skip-link" href="#diagnostic-main">Skip to content</a>
      <SiteHeader activePage="diagnostic" />
      <main id="diagnostic-main" className="diagnostic-page">
        <section className="diagnostic-hero section-wrap">
          <span className="eyebrow"><span className="eyebrow-line" /> A QUICK CHECK-IN</span>
          <h1>Find a good place<br /><em>to start.</em></h1>
          <p>Try five short questions in one subject. Your result is a practice suggestion—not a formal assessment.</p>
        </section>

        <section className="diagnostic-card section-wrap" aria-labelledby="diagnostic-heading">
          <div className="diagnostic-card-top">
            <div className="diagnostic-subjects" role="group" aria-label="Choose a subject">
              {exerciseSubjects.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`subject-option${subjectId === item.id ? " is-selected" : ""}`}
                  aria-pressed={subjectId === item.id}
                  onClick={() => selectSubject(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="challenge-progress">
              <span>{isComplete ? "CHECK-IN COMPLETE" : `QUESTION ${questionIndex + 1} / ${questions.length}`}</span>
              <div className="progress-track" role="progressbar" aria-label="Diagnostic progress" aria-valuemin="0" aria-valuemax={questions.length} aria-valuenow={Math.min(questionIndex + 1, questions.length)}>
                <span style={{ width: `${isComplete ? 100 : progress}%` }} />
              </div>
            </div>
          </div>

          {!isComplete ? (
            <div className="diagnostic-question">
              <span className="eyebrow"><span className="eyebrow-line" /> {subject.label.toUpperCase()} · QUESTION {questionIndex + 1}</span>
              <h2 id="diagnostic-heading">{question.prompt}</h2>
              <div className="diagnostic-options" role="group" aria-label="Answer choices">
                {question.options.map((option, index) => (
                  <button
                    type="button"
                    className={`diagnostic-option${selectedAnswer === index ? " is-selected" : ""}`}
                    key={option}
                    aria-pressed={selectedAnswer === index}
                    disabled={Boolean(feedback)}
                    onClick={() => setSelectedAnswer(index)}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>{option}
                  </button>
                ))}
              </div>
              {feedback && (
                <div className={`answer-feedback ${feedback}`} role="status" aria-live="polite">
                  <strong>{feedback === "correct" ? "Correct. Keep going." : "Not quite. Take a look at the reasoning."}</strong>
                  <p>{question.explanation}</p>
                </div>
              )}
              <div className="diagnostic-actions">
                <button
                  className="button button-lime"
                  type="button"
                  onClick={checkAnswer}
                  disabled={selectedAnswer === null || Boolean(feedback)}
                >
                  Check answer <span aria-hidden="true">→</span>
                </button>
                <button className="next-question" type="button" onClick={nextQuestion} disabled={!feedback}>
                  {questionIndex === questions.length - 1 ? "See my suggestion" : "Next question"}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="diagnostic-result" role="status" aria-live="polite">
              <span className="eyebrow"><span className="eyebrow-line" /> YOUR STARTING POINT</span>
              <div className="diagnostic-result-score">{score}<span> / {questions.length} correct</span></div>
              <h2 id="diagnostic-heading">Try {recommendedLevel.label} {subject.label.toLowerCase()} practice first.</h2>
              <p>This quick check is only a guide. If this level feels too easy or too challenging, choose another level or talk to a tutor.</p>
              <div className="diagnostic-result-actions">
                <a className="button button-dark" href={`/playground/?level=${recommendedLevelId}&subject=${subjectId}`}>
                  Practise at this level <span aria-hidden="true">→</span>
                </a>
                <button className="text-link" type="button" onClick={restart}>Try the check again</button>
              </div>
            </div>
          )}
        </section>
        <p className="diagnostic-footnote section-wrap">No account needed. Your answers stay in this browser session.</p>
      </main>
      <footer className="footer">
        <div className="section-wrap footer-inner">
          <Brand homeHref="/" />
          <p>Make sense of maths. Make room for what's next.</p>
          <a href="/book/">Plan a lesson</a>
          <span className="copyright">© {new Date().getFullYear()} KafMaths Academy</span>
        </div>
      </footer>
    </>
  );
}
