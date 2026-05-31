import { Question, PersonalityKey, personalities } from "../data";

type Props = {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (personality: PersonalityKey) => void;
};

export default function QuestionCard({
  question,
  questionIndex,
  totalQuestions,
  onAnswer,
}: Props) {
  return (
    <div className="card">
      <span className="badge">
        Question {questionIndex + 1} of {totalQuestions}
      </span>
      <h1 className="question-text">{question.text}</h1>
      <div className="answers">
        {question.answers.map((answer, i) => (
          <button
            key={i}
            className="answer"
            onClick={() => onAnswer(answer.personality)}
          >
            <span className="answer-icon">
              {personalities[answer.personality].icon}
            </span>
            <span>{answer.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
