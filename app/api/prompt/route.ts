import { OpenAi } from "@/integrations/openai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const { prompt } = await request.json();
    const response = await OpenAi.prompt(prompt);

    return NextResponse.json({ response }, { status: 200 });
}
