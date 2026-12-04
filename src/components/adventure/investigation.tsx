"use client";

import { useLayoutEffect, useRef, useState, type Ref } from "react";
import type { Investigation as Question } from "@/content/adventures";
import { StoppedClock } from "./clockwork-labs";
import { LearningActivity } from "./learning-activity";
import { LearningIcon } from "./learning-figures";

const shapeDescriptions: Record<string, string> = {
  circle: "A curved edge with no corners",
  triangle: "Three straight sides and three corners",
  square: "Four equal straight sides and four corners",
};

export function Investigation({
  question,
  solved,
  onSolve,
  earlyReader,
  focusHeading,
  headingRef,
}: {
  question: Question;
  solved: boolean;
  onSolve: () => void;
  earlyReader?: boolean;
  focusHeading?: boolean;
  headingRef?: Ref<HTMLHeadingElement>;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [hintCount, setHintCount] = useState(0);
  const result = useRef<HTMLDivElement>(null);
  const focusResult = useRef(false);
  const { id, title, choices, correct, hints, feedback, explanation } = question;

  useLayoutEffect(() => {
    if (!solved || !focusResult.current) return;
    result.current?.focus();
    focusResult.current = false;
  }, [solved]);

  function checkAnswer() {
    if (solved) return;
    if (choice === null) {
      setMessage(earlyReader ? "Choose an answer first." : "Choose one possibility to investigate.");
      return;
    }
    if (choice !== correct) {
      setMessage(feedback[choice]);
      return;
    }
    focusResult.current = true;
    onSolve();
  }

  return (
    <section className="adventure-investigation" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} ref={headingRef} tabIndex={focusHeading ? -1 : undefined}>{title}</h3>
      <div>
        {question.diagram === "stopped-clock" && <StoppedClock />}
        {question.activity && question.activity.kind !== "sequence" && <LearningActivity activity={question.activity} solved={solved} />}
        <fieldset disabled={solved}>
          <legend>{question.question}</legend>
          <div className="adventure-choices">
            {choices.map((option, index) => (
              <label key={option}>
                <input
                  type="radio"
                  name={id}
                  value={index}
                  checked={index === (solved ? correct : choice)}
                  onChange={() => { setChoice(index); setMessage(""); }}
                />
                {question.figures && <LearningIcon figure={question.figures[index]} />}
                <span>{option}</span>
                {question.figures && shapeDescriptions[question.figures[index]] && (
                  <span className="sr-only">{shapeDescriptions[question.figures[index]]}</span>
                )}
              </label>
            ))}
          </div>
        </fieldset>
        {!solved && (
          <div className="adventure-actions">
            <button type="button" className="adventure-button" onClick={checkAnswer}>{earlyReader ? "Check your answer" : "Check your reasoning"}</button>
            <button
              type="button"
              className="adventure-button adventure-secondary"
              aria-controls={`${id}-hints`}
              aria-expanded={hintCount > 0}
              aria-disabled={hintCount >= hints.length}
              onClick={() => setHintCount((count) => Math.min(count + 1, hints.length))}
            >
              {hintCount === 0 ? "Ask for a hint" : hintCount < hints.length ? "Show another hint" : "Both hints shown"}
            </button>
          </div>
        )}
        <div id={`${id}-hints`} className="adventure-hints" hidden={hintCount === 0}>
          <ol>{hints.slice(0, hintCount).map((hint) => <li key={hint}>{hint}</li>)}</ol>
        </div>
        <p className="adventure-feedback" role="status" aria-atomic="true">
          {solved ? "" : message}
        </p>
        {solved && (
          <div className="adventure-success" ref={result} tabIndex={-1}>
            <strong>{earlyReader ? "Discovery made!" : "Discovery illuminated!"}</strong>
            <p>{explanation}</p>
            {question.activity?.kind === "sequence" && <LearningActivity activity={question.activity} solved />}
            {question.expanded && <details><summary>For grown-ups</summary><p>{question.expanded}</p></details>}
          </div>
        )}
      </div>
    </section>
  );
}
