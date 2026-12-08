import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { description, location, type } = await request.json();
    if (!description?.trim()) {
      return NextResponse.json({ error: "Please provide an incident description." }, { status: 400 });
    }
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key is missing. Add GEMINI_API_KEY to .env.local and restart the server." }, { status: 500 });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const prompt = `You are an assistant for a DISASTER RESPONSE TRAINING PROTOTYPE. Assess only the information supplied; do not claim to verify an event or dispatch help. Return concise plain text with exactly these headings: Likely hazard, Suggested severity (Low/Medium/High/Critical), Why it matters, Suggested next steps. Mention uncertainty and advise contacting official emergency services for immediate danger. Never invent confirmed facts.\nIncident type: ${type || "Unspecified"}\nLocation: ${location || "Not provided"}\nReport: ${description}`;
    const response = await ai.models.generateContent({ model, contents: prompt });
    return NextResponse.json({ analysis: response.text || "No analysis was returned." });
  } catch (error) {
    console.error("AI analysis error:", error);
    return NextResponse.json({ error: "AI analysis failed. Check your API key, internet connection and model availability." }, { status: 500 });
  }
}
