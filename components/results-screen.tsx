"use client";

import { Button } from "@/components/ui/button";
import { Trophy, Target, Clock, CheckCircle2, XCircle, Activity } from "lucide-react";
import { getBestScore, saveBestScore, type BestScore } from "@/lib/storage";
import { useEffect, useState } from "react";

interface ResultsScreenProps {
  result: {
    wpm: number;
    accuracy: number;
    correctCharacters: number;
    incorrectCharacters: number;
    timeElapsed: number;
  };
  onRestart: () => void;
}

export function ResultsScreen({ result, onRestart }: ResultsScreenProps) {
  const [bestScore, setBestScore] = useState<BestScore | null>(null);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [testsCompleted, setTestsCompleted] = useState(0);

  useEffect(() => {
    const existing = getBestScore();
    setBestScore(existing);

    // Increment tests completed
    const currentCount = parseInt(localStorage.getItem("testsCompleted") || "0");
    const newCount = currentCount + 1;
    localStorage.setItem("testsCompleted", newCount.toString());
    setTestsCompleted(newCount);

    // Check if this is a new record
    if (!existing || result.wpm > existing.wpm) {
      const newBest: BestScore = {
        wpm: result.wpm,
        accuracy: result.accuracy,
        date: new Date().toISOString(),
      };
      saveBestScore(newBest);
      setBestScore(newBest);
      setIsNewRecord(true);
    }
  }, [result]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full mx-auto space-y-2.5 sm:space-y-3.5">
      <div className="text-center space-y-2">
        {isNewRecord && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-wider animate-pulse border-2 border-black dark:border-white">
            <Trophy className="size-4" />
            New Personal Best!
          </div>
        )}
        <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white">
          TEST COMPLETE
        </h2>
        <div className="flex items-center justify-center gap-2">
          <div className="h-px w-12 bg-black dark:bg-white" />
          <div className="size-1.5 bg-black dark:bg-white rounded-full" />
          <div className="h-px w-12 bg-black dark:bg-white" />
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
        <div className="p-3 sm:p-4 bg-white dark:bg-black border-2 border-black dark:border-white rounded-lg text-center space-y-1.5">
          <div className="flex items-center justify-center gap-1.5 text-neutral-600 dark:text-neutral-400">
            <Target className="size-4" />
            <span className="text-xs font-bold uppercase tracking-wider">WPM</span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-black dark:text-white">{result.wpm}</div>
          <div className="text-[10px] text-neutral-500 dark:text-neutral-500 font-medium">Words Per Minute</div>
        </div>

        <div className="p-3 sm:p-4 bg-white dark:bg-black border-2 border-black dark:border-white rounded-lg text-center space-y-1.5">
          <div className="flex items-center justify-center gap-1.5 text-neutral-600 dark:text-neutral-400">
            <Trophy className="size-4" />
            <span className="text-xs font-bold uppercase tracking-wider">ACC</span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-black dark:text-white">{result.accuracy}%</div>
          <div className="text-[10px] text-neutral-500 dark:text-neutral-500 font-medium">Accuracy Rate</div>
        </div>

        <div className="p-3 sm:p-4 bg-white dark:bg-black border-2 border-black dark:border-white rounded-lg text-center space-y-1.5">
          <div className="flex items-center justify-center gap-1.5 text-neutral-600 dark:text-neutral-400">
            <Clock className="size-4" />
            <span className="text-xs font-bold uppercase tracking-wider">TIME</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-black dark:text-white">
            {formatTime(result.timeElapsed)}
          </div>
          <div className="text-[10px] text-neutral-500 dark:text-neutral-500 font-medium">Duration</div>
        </div>

        <div className="p-3 sm:p-4 bg-white dark:bg-black border-2 border-black dark:border-white rounded-lg text-center space-y-1.5">
          <div className="flex items-center justify-center gap-1.5 text-neutral-600 dark:text-neutral-400">
            <span className="text-xs font-bold uppercase tracking-wider">CHARS</span>
          </div>
          <div className="flex items-center justify-center gap-3 sm:gap-4 text-lg sm:text-xl font-black">
            <div className="flex items-center gap-1 text-black dark:text-white">
              <CheckCircle2 className="size-4 text-green-600 dark:text-green-400" />
              <span className="px-1 rounded bg-green-200/70 dark:bg-green-800/60">{result.correctCharacters}</span>
            </div>
            <div className="text-neutral-300 dark:text-neutral-700">/</div>
            <div className="flex items-center gap-1 text-black dark:text-white">
              <XCircle className="size-4 text-red-600 dark:text-red-400" />
              <span className="px-1 rounded bg-red-200/80 dark:bg-red-800/70">{result.incorrectCharacters}</span>
            </div>
          </div>
          <div className="text-[10px] text-neutral-500 dark:text-neutral-500 font-medium">Correct / Incorrect</div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-2.5">
        {bestScore && (
          <div className="p-3 bg-neutral-50 dark:bg-neutral-950 border-2 border-black dark:border-white rounded-lg">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-black dark:text-white">
                <Trophy className="size-4" />
                <span className="text-xs font-black uppercase tracking-wider">Best</span>
              </div>
              <div className="text-right">
                <div className="text-sm sm:text-base font-black text-black dark:text-white">{bestScore.wpm} WPM</div>
                <div className="text-[10px] text-neutral-600 dark:text-neutral-400 font-medium">
                  {bestScore.accuracy}%
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="p-3 bg-neutral-50 dark:bg-neutral-950 border-2 border-black dark:border-white rounded-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-black dark:text-white">
              <Activity className="size-4" />
              <span className="text-xs font-black uppercase tracking-wider">Tests</span>
            </div>
            <div className="text-right">
              <div className="text-sm sm:text-base font-black text-black dark:text-white">{testsCompleted}</div>
              <div className="text-[10px] text-neutral-600 dark:text-neutral-400 font-medium">
                Completed
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-3 pt-1.5">
        <Button onClick={onRestart} size="sm" className="bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black font-black border-2 border-black dark:border-white uppercase tracking-wide px-4 py-1.5">
          Try Again
        </Button>
      </div>
    </div>
  );
}

