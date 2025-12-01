import OpenAI from "openai";

export namespace OpenAi {
    const client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY_TEST,
    });

    export const prompt = async (prompt: string) => {
        const response = await client.responses.create({
            model: "gpt-4.1",
            input: prompt.trim(),
            store: false,
        });

        if (response.error) {
            return undefined;
        }

        return response.output_text;
    };
}
