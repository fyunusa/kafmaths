import { useState } from "react";
import { Brand, default as SiteHeader } from "../components/SiteHeader.jsx";
import {
  diagnosticBlockResult,
  diagnosticQuestions,
  PASS_MARK,
  practiceLevelForDiagnosticLevel,
  QUESTIONS_PER_LEVEL,
} from "../data/diagnostic.js";
import { exerciseLevels, exerciseSubjects } from "../data/exercises.js";

export default function DiagnosticPage() {
  const [subjectId, setSubjectId] = useState("mathematics");
  const [blockIndex, setBlockIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [blockScore, setBlockScore] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [screen, setScreen] = useState("question");

  const blocks = diagnosticQuestions[subjectId];
  const question = blocks[blockIndex][questionIndex];
  const subject = exerciseSubjects.find((item) => item.id === subjectId);
  const totalQuestions = blocks.length * QUESTIONS_PER_LEVEL;
  const answered = blockIndex * QUESTIONS_PER_LEVEL + questionIndex + (feedback || screen !== "question" ? 1 : 0);
  const result = diagnosticBlockResult(blockIndex, blockScore);
  const recommendedLevelId = practiceLevelForDiagnosticLevel(result.level);
  const recommendedLevel = exerciseLevels.find((item) => item.id === recommendedLevelId);

  const restart = () => {
    setBlockIndex(0);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setBlockScore(0);
    setTotalScore(0);
    setScreen("question");
  };

  const selectSubject = (id) => {
    if (id === subjectId) return;
    setSubjectId(id);
    restart();
  };

  const checkAnswer = () => {
    if (selectedAnswer === null || feedback) return;
    const isCorrect = selectedAnswer === question.answer;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) {
      setBlockScore((score) => score + 1);
      setTotalScore((score) => score + 1);
    }
  };

  const nextQuestion = () => {
    if (!feedback) return;
    if (questionIndex === QUESTIONS_PER_LEVEL - 1) {
      setScreen(result.complete ? "result" : "block");
      return;
    }
    setQuestionIndex((index) => index + 1);
    setSelectedAnswer(null);
    setFeedback(null);
  };

  const nextBlock = () => {
    setBlockIndex((index) => index + 1);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setBlockScore(0);
    setScreen("question");
  };

  return (
    <>
      <a className="skip-link" href="#diagnostic-main">Skip to content</a>
      <SiteHeader activePage="diagnostic" />
      <main id="diagnostic-main" className="diagnostic-page">
        <section className="diagnostic-hero section-wrap">
          <span className="eyebrow"><span className="eyebrow-line" /> A STEP-BY-STEP CHECK-IN</span>
          <h1>See how far<br /><em>you can go.</em></h1>
          <p>Choose maths or physics and work through up to 100 questions in ten increasingly challenging blocks. Get at least 8 out of 10 correct to unlock each level and continue. This is a practice guide, not a formal assessment or school grade.</p>
        </section>

        <section className="diagnostic-card section-wrap" aria-labelledby="diagnostic-heading">
          <div className="diagnostic-card-top">
            <div>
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
              <small className="diagnostic-subject-note">Changing subject starts a new check.</small>
            </div>
            <div className="challenge-progress">
              <span>{answered} / {totalQuestions} ANSWERED</span>
              <div className="progress-track" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax={totalQuestions} aria-valuenow={answered}>
                <span style={{ width: `${answered / totalQuestions * 100}%` }} />
              </div>
            </div>
          </div>

          {screen === "question" ? (
            <div className="diagnostic-question">
              <span className="eyebrow"><span className="eyebrow-line" /> {subject.label.toUpperCase()} · LEVEL {(blockIndex + 1) * QUESTIONS_PER_LEVEL} · QUESTION {questionIndex + 1} / {QUESTIONS_PER_LEVEL}</span>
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
                <button className="button button-lime" type="button" onClick={checkAnswer} disabled={selectedAnswer === null || Boolean(feedback)}>
                  Check answer <span aria-hidden="true">→</span>
                </button>
                <button className="next-question" type="button" onClick={nextQuestion} disabled={!feedback}>
                  {questionIndex === QUESTIONS_PER_LEVEL - 1 ? "See block result" : "Next question"}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ) : screen === "block" ? (
            <div className="diagnostic-result" role="status" aria-live="polite">
              <span className="eyebrow"><span className="eyebrow-line" /> BLOCK COMPLETE</span>
              <div className="diagnostic-result-score">{blockScore}<span> / {QUESTIONS_PER_LEVEL} correct in this block</span></div>
              <h2 id="diagnostic-heading">Level {result.level} unlocked!</h2>
              <p>You needed {PASS_MARK} correct to pass. Ready to try the next, more challenging block?</p>
              <div className="diagnostic-result-actions">
                <button className="button button-lime" type="button" onClick={nextBlock}>Continue to level {result.level + QUESTIONS_PER_LEVEL} <span aria-hidden="true">→</span></button>
              </div>
            </div>
          ) : (
            <div className="diagnostic-result" role="status" aria-live="polite">
              <span className="eyebrow"><span className="eyebrow-line" /> YOUR {subject.label.toUpperCase()} CHECK-IN</span>
              <div className="diagnostic-result-score">{result.level > 0 ? `Level ${result.level}` : "Starting out"}</div>
              <h2 id="diagnostic-heading">{result.level > 0 ? `Your highest unlocked level is ${result.level}.` : "No level unlocked yet."}</h2>
              <p>You answered {totalScore} of {answered} questions correctly. {result.passed ? "You passed all ten blocks." : `In the level ${(blockIndex + 1) * QUESTIONS_PER_LEVEL} block, you scored ${blockScore} out of ${QUESTIONS_PER_LEVEL}; ${PASS_MARK} are needed to unlock it.`}</p>
              <p>Try {recommendedLevel.label.toLowerCase()} {subject.label.toLowerCase()} practice as a starting point. This is a rough suggestion, not a formal assessment or school grade. Change levels whenever you need to.</p>
              <div className="diagnostic-result-actions">
                <a className="button button-dark" href={`/playground/?level=${recommendedLevelId}&subject=${subjectId}`}>
                  Try {recommendedLevel.label.toLowerCase()} practice <span aria-hidden="true">→</span>
                </a>
                <button className="text-link" type="button" onClick={restart}>Try the check again</button>
              </div>
            </div>
          )}
        </section>
        <p className="diagnostic-footnote section-wrap">No account needed. Progress is only kept while this page is open.</p>
      </main>
      <footer className="footer">
        <div className="section-wrap footer-inner">
          <Brand homeHref="/" />
          <p>Make sense of maths. Make room for what's next.</p>
          <a href="/book/">Plan a lesson</a>
          <span className="copyright">© {new Date().getFullYear()} KAFMATHS ACADEMY</span>
        </div>
      </footer>
    </>
  );
}
