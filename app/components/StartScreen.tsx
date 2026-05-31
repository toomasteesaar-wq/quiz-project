type Props = {
  onStart: () => void;
};

export default function StartScreen({ onStart }: Props) {
  return (
    <div className="card start-card">
      <span className="badge">5 questions · 1 minute</span>
      <h1 className="title">What&apos;s Your Coffee Personality? ☕</h1>
      <p className="subtitle">
        Five quick lifestyle questions. At the end, we&apos;ll match you to your
        coffee soulmate (and show you how the other three stack up).
      </p>
      <button className="start-btn" onClick={onStart}>
        Start the Quiz →
      </button>
      <p className="legal">
        Honest answers only. No leaderboards, no email signup.
      </p>
    </div>
  );
}
