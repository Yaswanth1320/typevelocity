import { NextResponse } from "next/server";

/**
 * API route to fetch random sentences
 * Using a free API service for random quotes/sentences
 */
export async function GET() {
  try {
    // Using quotable.io API for random quotes
    const response = await fetch("https://api.quotable.io/random?minLength=100&maxLength=200", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch sentence");
    }

    const data = await response.json();
    return NextResponse.json({ text: data.content });
  } catch (error) {
    // Fallback sentences if API fails
    const fallbackSentences = [
      "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet at least once.",
      "Programming is the art of telling another human being what one wants the computer to do. The programmer uses a medium of expression that is human-readable but can be efficiently translated into instructions executable by a machine.",
      "The best way to learn a new programming language is by writing programs in it. The only way to learn a new programming language is by writing programs in it.",
      "Code is like humor. When you have to explain it, it's bad. Good code is its own best documentation.",
      "First, solve the problem. Then, write the code. Make it work, make it right, make it fast.",
      "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      "The most disastrous thing that you can ever learn is your first programming language. It will shape the way you think about programming.",
      "The best programs are written so that computing machines can perform them quickly and so that human beings can understand them clearly.",
    ];

    const randomSentence =
      fallbackSentences[Math.floor(Math.random() * fallbackSentences.length)];

    return NextResponse.json({ text: randomSentence });
  }
}

