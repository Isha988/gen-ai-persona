import { NextResponse } from "next/server";
import OpenAI from "openai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY as string;

const client = new OpenAI({
  apiKey: GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export async function POST(request: Request) {
  const { message } = await request.json();

  const response = await client.chat.completions.create({
    model: "gemini-2.0-flash",
    messages: [{ role: "user", content: message }],
  });
  console.log(response.choices[0].message.content);
  return NextResponse.json({ message: response.choices[0].message.content, response });
}
