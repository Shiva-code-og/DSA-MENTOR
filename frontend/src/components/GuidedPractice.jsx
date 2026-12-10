import { useState } from 'react';
import { Link } from 'react-router-dom';
import { guidedPractice } from '../api/guidedPractice';

export default function GuidedPractice({ lesson, nextId, videoPractice, onOpenVideo, busy }) {
  const [, prompt, approach, pseudocode] = lesson;
  const [prediction, setPrediction] = useState('');
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="guided-practice">
      <section>
        <h3>Start with one decision</h3>
        <label htmlFor="pattern-prediction">{prompt}</label>
        <textarea
          id="pattern-prediction"
          rows={3}
          value={prediction}
          onChange={event => setPrediction(event.target.value)}
          placeholder="Try one small example and write what you would track."
        />
        <button className="btn-get-hint" type="button" onClick={() => setRevealed(!revealed)}>
          {revealed ? 'Hide approach' : 'Reveal approach'}
        </button>
        {revealed && (
          <div>
            <h3>Approach</h3>
            <p>{approach}</p>
            <details>
              <summary>Show pseudocode</summary>
              <ol>{pseudocode.split('\n').map(step => <li key={step}>{step}</li>)}</ol>
            </details>
            <p>Trace the steps with one sample, then translate them into your own code in the editor.</p>
          </div>
        )}
      </section>
      <section>
        <h3>Links</h3>
        <p>{videoPractice
          ? 'This problem is in practice mode. You can still preview your code.'
          : 'Opening the walkthrough switches this problem to practice mode. Practice attempts earn no credit.'}</p>
        <button className="btn-run-code" type="button" onClick={onOpenVideo} disabled={busy}>
          Open YouTube walkthrough
        </button>
      </section>
      {nextId && (
        <Link to={`/problems/${nextId}`}>
          {guidedPractice[nextId] ? `Next guided problem · ${guidedPractice[nextId][0]}` : 'Continue to independent practice'}
        </Link>
      )}
    </div>
  );
}
