"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  analyzeTyping,
  calculateAccuracy,
  calculateWPM,
  countCharacters,
  type CharacterAnalysis,
} from "@/lib/typing-utils";

export type TestState = "idle" | "countdown" | "typing" | "finished";

export interface TypingTestResult {
  wpm: number;
  accuracy: number;
  correctCharacters: number;
  incorrectCharacters: number;
  timeElapsed: number;
}

interface UseTypingTestOptions {
  targetText: string;
  countdownSeconds?: number;
  onFinish?: (result: TypingTestResult) => void;
}

export function useTypingTest({
  targetText,
  countdownSeconds = 3,
  onFinish,
}: UseTypingTestOptions) {
  const [state, setState] = useState<TestState>("idle");
  const [userInput, setUserInput] = useState("");
  const [countdown, setCountdown] = useState(countdownSeconds);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [analysis, setAnalysis] = useState<CharacterAnalysis[]>([]);

  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Initialize analysis when target text changes
  useEffect(() => {
    if (targetText && state === "idle") {
      setAnalysis(analyzeTyping("", targetText));
    }
  }, [targetText, state]);

  // Update analysis when user input changes
  useEffect(() => {
    if (state === "typing" || state === "finished") {
      setAnalysis(analyzeTyping(userInput, targetText));
    }
  }, [userInput, targetText, state]);

  // Countdown timer
  useEffect(() => {
    if (state === "countdown") {
      countdownIntervalRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setState("typing");
            startTimeRef.current = Date.now();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
    }

    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, [state]);

  // Typing timer
  useEffect(() => {
    if (state === "typing") {
      timerIntervalRef.current = setInterval(() => {
        if (startTimeRef.current) {
          const elapsed = (Date.now() - startTimeRef.current) / 1000;
          setTimeElapsed(elapsed);
        }
      }, 100); // Update every 100ms for smooth display
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [state]);

  // Check if test is complete
  useEffect(() => {
    if (state === "typing" && userInput.length >= targetText.length) {
      const stats = countCharacters(analysis);
      const wpm = calculateWPM(stats.correct, timeElapsed);
      const accuracy = calculateAccuracy(stats.correct, stats.total);

      const result: TypingTestResult = {
        wpm,
        accuracy,
        correctCharacters: stats.correct,
        incorrectCharacters: stats.incorrect,
        timeElapsed,
      };

      setState("finished");
      onFinish?.(result);
    }
  }, [userInput, targetText, state, analysis, timeElapsed, onFinish]);

  const startTest = useCallback(() => {
    setState("countdown");
    setCountdown(countdownSeconds);
    setUserInput("");
    setTimeElapsed(0);
    startTimeRef.current = null;
  }, [countdownSeconds]);

  const resetTest = useCallback(() => {
    setState("idle");
    setUserInput("");
    setCountdown(countdownSeconds);
    setTimeElapsed(0);
    startTimeRef.current = null;
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, [countdownSeconds]);

  const handleInputChange = useCallback(
    (value: string) => {
      if (state === "typing") {
        setUserInput(value);
      }
    },
    [state]
  );

  const stats = countCharacters(analysis);
  const currentWPM = state === "typing" ? calculateWPM(stats.correct, timeElapsed) : 0;
  const currentAccuracy =
    state === "typing" || state === "finished"
      ? calculateAccuracy(stats.correct, stats.total)
      : 100;

  return {
    state,
    userInput,
    countdown,
    timeElapsed,
    analysis,
    currentWPM,
    currentAccuracy,
    stats,
    startTest,
    resetTest,
    handleInputChange,
  };
}

