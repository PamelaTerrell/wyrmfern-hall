"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Investigation as Question } from "@/content/adventures";

export function Investigation({
  question,
  solved,
  onSolve,
}: {
  question: Question;
  solved: boolean;
  onSolve: () => void;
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
      setMessage("Choose one possibility to investigate.");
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
      <h3 id={`${id}-title`}>{title}</h3>
      <div>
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
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {!solved && (
          <div className="adventure-actions">
            <button type="button" className="adventure-button" onClick={checkAnswer}>Check your reasoning</button>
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
            <strong>Discovery illuminated!</strong>
            <p>{explanation}</p>
          </div>
        )}
      </div>
    </section>
  );
}
