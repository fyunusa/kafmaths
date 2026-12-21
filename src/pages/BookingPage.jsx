import { useState } from "react";
import { Brand, default as SiteHeader } from "../components/SiteHeader.jsx";
import { createWhatsAppUrl } from "../config/site.js";
import { curricula } from "../data/curriculumExercises.js";
import { exerciseLevels, exerciseSubjects } from "../data/exercises.js";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const commonTimeZones = [
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Madrid",
  "Europe/Rome",
  "Europe/Amsterdam",
  "America/New_York",
  "America/Toronto",
  "America/Los_Angeles",
  "Asia/Dubai",
  "Africa/Lagos",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Australia/Sydney",
];
const bookingSubjects = [
  ...exerciseSubjects,
  { id: "it", label: "Information Technology" },
];

function getLocalTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}

function isValidTimeZone(value) {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value }).format(new Date());
    return true;
  } catch (error) {
    if (error instanceof RangeError) return false;
    throw error;
  }
}

export default function BookingPage() {
  const [subjectId, setSubjectId] = useState("mathematics");
  const [levelId, setLevelId] = useState("secondary");
  const [curriculumId, setCurriculumId] = useState("core");
  const [otherCurriculum, setOtherCurriculum] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [hours, setHours] = useState("1");
  const [preferredTime, setPreferredTime] = useState("");
  const [timeZone, setTimeZone] = useState(getLocalTimeZone);
  const [requestUrl, setRequestUrl] = useState("");
  const [formError, setFormError] = useState("");

  const subject = bookingSubjects.find((item) => item.id === subjectId);
  const level = exerciseLevels.find((item) => item.id === levelId);
  const curriculum = curricula.find((item) => item.id === curriculumId);

  const updateForm = (update) => {
    update();
    setRequestUrl("");
    setFormError("");
  };

  const toggleDay = (day) => {
    updateForm(() => {
      setSelectedDays((currentDays) =>
        currentDays.includes(day)
          ? currentDays.filter((currentDay) => currentDay !== day)
          : [...currentDays, day],
      );
    });
  };

  const submitRequest = (event) => {
    event.preventDefault();
    if (selectedDays.length === 0) {
      setFormError("Choose at least one preferred day.");
      return;
    }
    if (!preferredTime) {
      setFormError("Choose a preferred start time.");
      return;
    }
    const lessonHours = Number(hours);
    if (!Number.isFinite(lessonHours) || lessonHours < 0.5 || !Number.isInteger(lessonHours * 2)) {
      setFormError("Enter a lesson length of at least 0.5 hours in half-hour increments.");
      return;
    }
    if (!isValidTimeZone(timeZone.trim())) {
      setFormError("Enter a valid timezone, such as Europe/Paris or America/New_York.");
      return;
    }
    if (curriculumId === "other" && otherCurriculum.trim() === "") {
      setFormError("Tell us which curriculum you follow, or choose “Not sure / general support”.");
      return;
    }

    const curriculumName = curriculumId === "other"
      ? otherCurriculum.trim()
      : curriculumId === "core" ? "Not sure / general support" : curriculum.label;
    const message = [
      "Hello KafMaths Academy! I'd like to request a lesson.",
      `Subject: ${subject.label}`,
      `Level: ${level.label}`,
      `Curriculum: ${curriculumName}`,
      `Preferred days: ${selectedDays.join(", ")}`,
      `Preferred start time: ${preferredTime} (${timeZone.trim()})`,
      `Lesson length: ${lessonHours} hour${lessonHours === 1 ? "" : "s"} per session`,
      "Please let me know if this schedule can work.",
    ].join("\n");
    setRequestUrl(createWhatsAppUrl(message));
  };

  return (
    <>
      <a className="skip-link" href="#booking-main">Skip to content</a>
      <SiteHeader activePage="booking" />
      <main id="booking-main" className="booking-page">
        <section className="booking-hero section-wrap">
          <span className="eyebrow"><span className="eyebrow-line" /> A SCHEDULE THAT SUITS YOU</span>
          <h1>Plan lessons<br /><em>around your life.</em></h1>
          <p>Choose your subject, preferred days, local start time and lesson length. Faisol will confirm the schedule with you.</p>
        </section>

        <section className="booking-layout section-wrap">
          <form className="booking-form" onSubmit={submitRequest} noValidate>
            <div className="booking-form-heading">
              <span className="eyebrow"><span className="eyebrow-line" /> YOUR LESSON REQUEST</span>
              <h2>Build your plan</h2>
              <p>These are your preferences, not a confirmed booking.</p>
            </div>

            <div className="booking-fields-two">
              <label className="booking-field">
                <span>Subject</span>
                <select value={subjectId} onChange={(event) => updateForm(() => setSubjectId(event.target.value))}>
                  {bookingSubjects.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
                </select>
              </label>
              <label className="booking-field">
                <span>Student level</span>
                <select value={levelId} onChange={(event) => updateForm(() => setLevelId(event.target.value))}>
                  {exerciseLevels.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
                </select>
              </label>
            </div>

            <label className="booking-field">
              <span>Curriculum <small>Optional</small></span>
              <select value={curriculumId} onChange={(event) => updateForm(() => setCurriculumId(event.target.value))}>
                {curricula.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.id === "core" ? "Not sure / general support" : item.label}
                  </option>
                ))}
              </select>
            </label>
            {curriculumId === "other" && (
              <label className="booking-field">
                <span>Which curriculum do you follow?</span>
                <input
                  type="text"
                  value={otherCurriculum}
                  onChange={(event) => updateForm(() => setOtherCurriculum(event.target.value))}
                  placeholder="Type your curriculum or exam system"
                  required
                />
              </label>
            )}

            <fieldset className="booking-days">
              <legend>Preferred recurring days</legend>
              <div className="day-options">
                {days.map((day) => (
                  <button
                    className={selectedDays.includes(day) ? "day-option is-selected" : "day-option"}
                    type="button"
                    key={day}
                    aria-pressed={selectedDays.includes(day)}
                    onClick={() => toggleDay(day)}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
              <small>Select one or more days that usually work for you.</small>
            </fieldset>

            <div className="booking-fields-two">
              <label className="booking-field">
                <span>Preferred start time</span>
                <input
                  type="time"
                  value={preferredTime}
                  onChange={(event) => updateForm(() => setPreferredTime(event.target.value))}
                  required
                />
              </label>
              <label className="booking-field">
                <span>Hours per lesson</span>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={hours}
                  onChange={(event) => updateForm(() => setHours(event.target.value))}
                  required
                />
              </label>
            </div>

            <label className="booking-field">
              <span>Your timezone</span>
              <input
                type="text"
                list="common-time-zones"
                value={timeZone}
                onChange={(event) => updateForm(() => setTimeZone(event.target.value))}
                placeholder="e.g. Europe/Paris"
                autoComplete="off"
                required
              />
              <datalist id="common-time-zones">
                {commonTimeZones.map((zone) => <option value={zone} key={zone} />)}
              </datalist>
              <small>We detected your timezone. You can change it to any valid IANA timezone.</small>
            </label>

            <button className="button button-lime booking-submit" type="submit">
              Prepare WhatsApp request <span aria-hidden="true">→</span>
            </button>
            {formError && <p className="booking-error" role="alert">{formError}</p>}
            {requestUrl && (
              <div className="booking-ready" role="status" aria-live="polite">
                <strong>Your schedule request is ready.</strong>
                <p>Times are written in your selected timezone. Faisol will confirm the lesson on WhatsApp.</p>
                <a className="button button-dark" href={requestUrl} target="_blank" rel="noopener noreferrer">
                  Send request to KafMaths Academy <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </form>

          <aside className="booking-aside">
            <div className="booking-aside-mark" aria-hidden="true">↗</div>
            <span className="eyebrow"><span className="eyebrow-line" /> FLEXIBLE ONLINE TUTORING</span>
            <h2>Your time zone.<br /><em>Your pace.</em></h2>
            <p>Students can request lesson times in their own timezone. Share the days and lesson length that fit your week, and Faisol will confirm what works.</p>
            <div className="booking-aside-list">
              <div><span>01</span><p>Choose one or more days</p></div>
              <div><span>02</span><p>Set your local time and lesson length</p></div>
              <div><span>03</span><p>Send your request; wait for confirmation</p></div>
            </div>
            <small>No slot is reserved until KafMaths Academy confirms it.</small>
          </aside>
        </section>
      </main>
      <footer className="footer">
        <div className="section-wrap footer-inner">
          <Brand homeHref="/" />
          <p>Make sense of maths. Make room for what's next.</p>
          <a href="/playground/">Try the playground</a>
          <span className="copyright">© {new Date().getFullYear()} KafMaths Academy</span>
        </div>
      </footer>
    </>
  );
}
