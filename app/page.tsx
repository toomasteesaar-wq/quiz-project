"use client";

import { useState } from "react";
import { questions, PersonalityKey } from "./data";
import StartScreen from "./components/StartScreen";
import QuestionCard from "./components/QuestionCard";
import ResultsScreen from "./components/ResultsScreen";

type Screen = "start" | "quiz" | "results";

const emptyScores: Record<PersonalityKey, number> = {
  "bold-adventurer": 0,
  "cozy-classic": 0,
  "sweet-enthusiast": 0,
  "night-owl": 0,
};

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityKey, number>>(emptyScores);

  function handleStart() {
    setScores(emptyScores);
    setQuestionIndex(0);
    setScreen("quiz");
  }

  function handleAnswer(personality: PersonalityKey) {
    const nextScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(nextScores);
    const nextIndex = questionIndex + 1;
    if (nextIndex >= questions.length) {
      setScreen("results");
    } else {
      setQuestionIndex(nextIndex);
    }
  }

  function handleRetake() {
    setScores(emptyScores);
    setQuestionIndex(0);
    setScreen("start");
  }

  return (
    <main className="page">
      {screen === "start" && <StartScreen onStart={handleStart} />}
      {screen === "quiz" && (
        <QuestionCard
          question={questions[questionIndex]}
          questionIndex={questionIndex}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}
      {screen === "results" && (
        <ResultsScreen
          scores={scores}
          totalQuestions={questions.length}
          onRetake={handleRetake}
        />
      )}
    </main>
  );
}
