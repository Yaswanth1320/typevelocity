"use client";

import { useState, useEffect } from "react";
import { TypingTest } from "@/components/typing-test";
import { ResultsScreen } from "@/components/results-screen";
import { ThemeToggle } from "@/components/theme-toggle";
import { Loader2, Keyboard, Sparkles } from "lucide-react";

type TestState = "loading" | "ready" | "finished";

interface TestResult {
  wpm: number;
  accuracy: number;
  correctCharacters: number;
  incorrectCharacters: number;
  timeElapsed: number;
}

export default function Home() {
  const [testState, setTestState] = useState<TestState>("loading");
  const [targetText, setTargetText] = useState("");
  const [result, setResult] = useState<TestResult | null>(null);

  const fetchSentence = async () => {
    try {
      const response = await fetch("/api/sentences");
      const data = await response.json();
      setTargetText(data.text);
      setTestState("ready");
    } catch (error) {
      console.error("Failed to fetch sentence:", error);
      // Fallback text
      setTargetText(
        "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet at least once."
      );
      setTestState("ready");
    }
  };

  useEffect(() => {
    fetchSentence();
  }, []);

  const handleFinish = (testResult: TestResult) => {
    setResult(testResult);
    setTestState("finished");
  };

  const handleRestart = () => {
    setResult(null);
    setTestState("loading");
    fetchSentence();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black py-4 px-3 sm:px-4">
      <ThemeToggle />
      {/* Keyboard Shortcuts - top left */}
      <div className="fixed top-4 left-4 z-30 flex flex-col gap-1 text-[9px] sm:text-[10px] text-neutral-700 dark:text-neutral-300">
        <span className="uppercase tracking-[0.16em] font-semibold">Shortcuts</span>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-900 border border-black dark:border-white rounded text-[9px] font-mono font-bold">
              SPACE
            </kbd>
            <span>Start</span>
          </div>
          <div className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-900 border border-black dark:border-white rounded text-[9px] font-mono font-bold">
              ESC
            </kbd>
            <span>Reset</span>
          </div>
          <div className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-900 border border-black dark:border-white rounded text-[9px] font-mono font-bold">
              TAB
            </kbd>
            <span>Focus</span>
          </div>
        </div>
      </div>
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-6 space-y-2">
          <div className="flex items-center justify-center gap-3">
            <div className="relative">
              <Keyboard className="size-6 sm:size-7 text-black dark:text-white" />
              <div className="absolute -top-1 -right-1 size-2 bg-black dark:bg-white rounded-full animate-pulse" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tighter text-black dark:text-white">
              TypeVelocity
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-medium">
            Master Your Speed. Measure Your Precision.
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <div className="h-px w-8 bg-black dark:bg-white" />
            <Sparkles className="size-3 text-black dark:text-white" />
            <div className="h-px w-8 bg-black dark:bg-white" />
          </div>
        </div>

        {testState === "loading" && (
          <div className="flex items-center justify-center min-h-[300px] border-2 border-black dark:border-white rounded-lg">
            <div className="text-center space-y-3">
              <Loader2 className="size-6 animate-spin mx-auto text-black dark:text-white" />
              <p className="text-sm font-medium text-black dark:text-white">
                Loading test...
              </p>
            </div>
          </div>
        )}

        {testState === "ready" && targetText && (
          <TypingTest targetText={targetText} onFinish={handleFinish} />
        )}

        {testState === "finished" && result && (
          <ResultsScreen result={result} onRestart={handleRestart} />
        )}

        {/* Footer */}
        <div className="mt-8 pt-6 border-t-2 border-black dark:border-white">
          <div className="text-center">
            <p className="text-[10px] sm:text-xs text-neutral-500 dark:text-neutral-500">
              Built with precision. Designed for speed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
