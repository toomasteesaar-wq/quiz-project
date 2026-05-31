import Image from "next/image";
import { PersonalityKey, personalities } from "../data";

type Props = {
  scores: Record<PersonalityKey, number>;
  totalQuestions: number;
  onRetake: () => void;
};

export default function ResultsScreen({ scores, totalQuestions, onRetake }: Props) {
  const sorted = (Object.keys(scores) as PersonalityKey[])
    .map((key) => ({
      personality: personalities[key],
      score: scores[key],
      percent: Math.round((scores[key] / totalQuestions) * 100),
    }))
    .sort((a, b) => b.percent - a.percent);

  const top = sorted[0];
  const rest = sorted.slice(1);

  return (
    <div className="results-wrap">
      <div className="card top-result-card">
        <span className="badge">Your top match</span>
        <div className="top-result-inner">
          <div className="top-image-wrap">
            <Image
              src={top.personality.image}
              alt={top.personality.name}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              priority
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="top-text">
            <p className="percent-big">{top.percent}%</p>
            <h1 className="top-name">{top.personality.name}</h1>
            <p className="top-coffee">{top.personality.coffee}</p>
            <p className="top-tagline">&ldquo;{top.personality.tagline}&rdquo;</p>
          </div>
        </div>
      </div>

      <h2 className="rest-heading">Also brewing inside you…</h2>
      <div className="rest-grid">
        {rest.map((r) => (
          <div key={r.personality.key} className="card rest-card">
            <div className="rest-image-wrap">
              <Image
                src={r.personality.image}
                alt={r.personality.name}
                fill
                sizes="(max-width: 768px) 100vw, 220px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="rest-text">
              <p className="rest-percent">{r.percent}%</p>
              <h3 className="rest-name">{r.personality.name}</h3>
              <p className="rest-coffee">{r.personality.coffee}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="retake-wrap">
        <button className="retake-btn" onClick={onRetake}>
          ↻ Retake the quiz
        </button>
      </div>
    </div>
  );
}
