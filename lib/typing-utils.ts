/**
 * Calculate Words Per Minute (WPM)
 * Standard formula: (characters typed / 5) / time in minutes
 */
export function calculateWPM(charactersTyped: number, timeInSeconds: number): number {
  if (timeInSeconds === 0) return 0;
  const minutes = timeInSeconds / 60;
  const words = charactersTyped / 5; // Standard: 5 characters = 1 word
  return Math.round(words / minutes);
}

/**
 * Calculate accuracy percentage
 */
export function calculateAccuracy(
  correctCharacters: number,
  totalCharacters: number
): number {
  if (totalCharacters === 0) return 100;
  return Math.round((correctCharacters / totalCharacters) * 100);
}

/**
 * Compare user input with target text and return character status
 */
export type CharacterStatus = "correct" | "incorrect" | "pending" | "extra";

export interface CharacterAnalysis {
  status: CharacterStatus;
  character: string;
}

export function analyzeTyping(
  userInput: string,
  targetText: string
): CharacterAnalysis[] {
  const result: CharacterAnalysis[] = [];
  const maxLength = Math.max(userInput.length, targetText.length);

  for (let i = 0; i < maxLength; i++) {
    if (i < userInput.length && i < targetText.length) {
      // Both characters exist - compare them
      if (userInput[i] === targetText[i]) {
        result.push({ status: "correct", character: targetText[i] });
      } else {
        result.push({ status: "incorrect", character: targetText[i] });
      }
    } else if (i < userInput.length) {
      // User has typed extra characters
      result.push({ status: "extra", character: userInput[i] });
    } else {
      // User hasn't typed this character yet
      result.push({ status: "pending", character: targetText[i] });
    }
  }

  return result;
}

/**
 * Count correct and incorrect characters
 */
export function countCharacters(analysis: CharacterAnalysis[]): {
  correct: number;
  incorrect: number;
  total: number;
} {
  let correct = 0;
  let incorrect = 0;

  analysis.forEach((char) => {
    if (char.status === "correct") {
      correct++;
    } else if (char.status === "incorrect" || char.status === "extra") {
      incorrect++;
    }
  });

  return {
    correct,
    incorrect,
    total: correct + incorrect,
  };
}

