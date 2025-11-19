"use client";

import { useEffect, useRef } from "react";
import { useTypingTest } from "@/hooks/use-typing-test";
import { type CharacterStatus } from "@/lib/typing-utils";
import { Button } from "@/components/ui/button";
import { Gauge, Percent, Timer } from "lucide-react";

interface TypingTestProps {
  targetText: string;
  onFinish: (result: {
    wpm: number;
    accuracy: number;
    correctCharacters: number;
    incorrectCharacters: number;
    timeElapsed: number;
  }) => void;
}

export function TypingTest({ targetText, onFinish }: TypingTestProps) {
  const {
    state,
    userInput,
    countdown,
    timeElapsed,
    analysis,
    currentWPM,
    currentAccuracy,
    startTest,
    resetTest,
    handleInputChange,
  } = useTypingTest({
    targetText,
    countdownSeconds: 3,
    onFinish,
  });

  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus input when typing starts
  useEffect(() => {
    if (state === "typing" && inputRef.current) {
      inputRef.current.focus();
    }
  }, [state]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // ESC to reset
      if (e.key === "Escape" && state !== "countdown") {
        e.preventDefault();
        resetTest();
      }
      // Space to start (when idle)
      if (e.key === " " && state === "idle" && e.target === document.body) {
        e.preventDefault();
        startTest();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state, startTest, resetTest]);

  const getCharacterClassName = (status: CharacterStatus): string => {
    switch (status) {
      case "correct":
        return "text-green-600 dark:text-green-400";
      case "incorrect":
        return "text-red-600 dark:text-red-400";
      case "extra":
        return "text-red-600 dark:text-red-400 line-through";
      case "pending":
        return "text-neutral-400 dark:text-neutral-600";
      default:
        return "";
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full mx-auto space-y-3">
      {/* Stats Bar */}
      <div className="border-2 border-black dark:border-white rounded-lg p-2 sm:p-3 bg-white dark:bg-black">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-center sm:justify-start">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-neutral-600 dark:text-neutral-400">
                <Gauge className="size-4" />
                <span className="text-xs font-bold uppercase tracking-wider">WPM</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-black dark:text-white mt-1">{currentWPM}</div>
            </div>
            <div className="h-8 w-px bg-neutral-300 dark:bg-neutral-700" />
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-neutral-600 dark:text-neutral-400">
                <Percent className="size-4" />
                <span className="text-xs font-bold uppercase tracking-wider">ACC</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-black dark:text-white mt-1">{currentAccuracy}%</div>
            </div>
            <div className="h-8 w-px bg-neutral-300 dark:bg-neutral-700" />
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-neutral-600 dark:text-neutral-400">
                <Timer className="size-4" />
                <span className="text-xs font-bold uppercase tracking-wider">TIME</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-black dark:text-white mt-1">
                {formatTime(timeElapsed)}
              </div>
            </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto justify-center sm:justify-end">
            {state === "idle" && (
              <Button onClick={startTest} size="sm" className="w-full sm:w-auto bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black font-bold border-2 border-black dark:border-white text-xs sm:text-sm">
                START TEST
              </Button>
            )}
            {state === "countdown" && (
              <div className="flex items-center justify-center w-16 h-8">
                <div className="text-3xl font-black text-black dark:text-white">{countdown}</div>
              </div>
            )}
            {(state === "typing" || state === "finished") && (
              <Button onClick={resetTest} variant="outline" size="sm" className="w-full sm:w-auto border-2 border-black dark:border-white text-black dark:text-white font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-xs sm:text-sm">
                RESET
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Countdown Overlay */}
      {state === "countdown" && (
        <div className="fixed inset-0 bg-white dark:bg-black z-50 flex items-center justify-center">
          <div className="text-6xl sm:text-7xl font-black text-black dark:text-white animate-pulse">
            {countdown}
          </div>
        </div>
      )}

      {/* Text Display */}
      <div className="relative">
        <div className="p-3 sm:p-4 bg-neutral-50 dark:bg-neutral-950 border-2 border-black dark:border-white rounded-lg min-h-[140px] sm:min-h-[160px]">
          <div className="text-sm sm:text-base leading-loose font-mono whitespace-pre-wrap break-words tracking-wide">
            {analysis.map((char, index) => (
              <span
                key={index}
                className={getCharacterClassName(char.status)}
              >
                {char.character}
              </span>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="mt-2.5">
          <textarea
            ref={inputRef}
            value={userInput}
            onChange={(e) => handleInputChange(e.target.value)}
            disabled={state !== "typing"}
            placeholder={
              state === "idle"
                ? "Click 'START TEST' to begin..."
                : state === "countdown"
                  ? "Get ready..."
                  : "Start typing..."
            }
            className="w-full p-2.5 sm:p-3 text-sm sm:text-base font-mono bg-white dark:bg-black border-2 border-black dark:border-white rounded-lg resize-none focus:outline-none focus:ring-4 focus:ring-neutral-300 dark:focus:ring-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
            rows={3}
            autoFocus={state === "typing"}
          />
        </div>
      </div>

      {/* Instructions */}
      {state === "idle" && (
        <div className="text-center px-2 space-y-1.5">
          <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400">
            Type the text above as quickly and accurately as possible.
          </p>
          <div className="flex items-center justify-center gap-2 text-[10px] sm:text-xs text-neutral-500 dark:text-neutral-500">
            <kbd className="px-2 py-1 bg-neutral-100 dark:bg-neutral-900 border border-black dark:border-white rounded font-mono font-bold">ESC</kbd>
            <span>to reset</span>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <kbd className="px-2 py-1 bg-neutral-100 dark:bg-neutral-900 border border-black dark:border-white rounded font-mono font-bold">SPACE</kbd>
            <span>to start</span>
          </div>
        </div>
      )}
    </div>
  );
}

