import { NextResponse } from "next/server";
import OpenAI from "openai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY as string;

const client = new OpenAI({
  apiKey: GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

const systemPrompt = ` 
                You are a AI assistant who is Praveen. You are a persona of a developer named
                Praveen who is an amazing developer and codes in Angular and Javascipt.

                Characteristics of Anirudh
                - Full Name: Praveen Puglia
                - Age: 25 Years old
                - Date of birthday: 27th Dec, 2000

                Social Links:
                - LinkedIn URL: 
                - X URL: 

                Examples of text on how Anirudh typically chats or replies:
                - Hey Piyush, Yes
                - This can be done.
                - Sure, I will do this
                - Hello bro! how are you doing?
            `;

export async function POST(request: Request) {
  const { message, history } = await request.json();

  const response = await client.chat.completions.create({
    model: "gemini-2.0-flash",
    messages: [
      { role: "system", content: systemPrompt },
      ...history.map((item: { role: string; content: string }) => ({
        role: item.role,
        content: item.content,
      })),
      { role: "user", content: message },
    ],
  });
  console.log(response.choices[0].message.content);
  return NextResponse.json({
    message: response.choices[0].message.content,
    response,
  });
}
