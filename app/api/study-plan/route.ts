
import { GoogleGenAI } from "@google/genai";

export async function POST(request: Request) {
  try {
    const { subjects, hours, days, difficulty } =
      await request.json();

    if (
      typeof subjects !== "string" ||
      subjects.trim().length === 0 ||
      subjects.length > 500 ||
      !Number.isInteger(hours) ||
      hours < 1 ||
      hours > 12 ||
      !Number.isInteger(days) ||
      days < 1 ||
      days > 30 ||
      !["Easy", "Moderate", "Hard"].includes(difficulty)
    ) {
      return Response.json(
        { error: "Please provide valid study details." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Create a practical study timetable.

      Subjects: ${subjects}
      Available hours per day: ${hours}
      Preparation duration: ${days} days
      Difficulty: ${difficulty}

      Provide:
      1. A day-wise study timetable.
      2. Subject-wise time allocation.
      3. Short breaks.
      4. Revision sessions.
      5. Study tips.

      Format the answer clearly using headings and bullet points.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return Response.json({
      plan: response.text || "No study plan was generated.",
    });

  } catch (error) {
    console.error("Gemini error:", error);

    return Response.json(
      { error: "Unable to generate study plan. Please try again." },
      { status: 500 }
    );
  }
}
