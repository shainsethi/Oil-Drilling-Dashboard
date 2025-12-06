import OpenAI from 'openai';
import { drillAiSystemPrompt } from './drillAiPrompt';

const openai = new OpenAI({
    baseURL: "https://models.inference.ai.azure.com",
    apiKey: process.env.GITHUB_TOKEN || '',
});

export interface ChatContext {
    wellData?: any[];
    wellName?: string;
    wellDepth?: number;
}

export async function generateChatResponse(
    userMessage: string,
    context: ChatContext,
    conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = []
): Promise<string> {

    if (!process.env.GITHUB_TOKEN) {
        return 'API key configuration error. Please add GITHUB_TOKEN to your .env file.';
    }

    // Start with base system prompt
    let systemPrompt = drillAiSystemPrompt;

    // Inject well data if available
    if (context.wellData && context.wellData.length > 0) {
        const firstDepth = context.wellData[0]?.depth;
        const lastDepth = context.wellData[context.wellData.length - 1]?.depth;

        systemPrompt += `
You currently have access to uploaded well data for **"${context.wellName}"**  
Depth range: **${firstDepth} ft – ${lastDepth} ft**

Sample rows (first 3):  
${JSON.stringify(context.wellData.slice(0, 3), null, 2)}

Use the STRICT TEMPLATE exactly as provided.
        `;
    } else {
        systemPrompt += `
No well data is currently uploaded. Ask the user to upload a well data file to begin analysis.
        `;
    }

    try {
        const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
            { role: 'system', content: systemPrompt }
        ];

        conversationHistory.forEach(msg =>
            messages.push({ role: msg.role, content: msg.content })
        );

        messages.push({ role: 'user', content: userMessage });

        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages,
            temperature: 0.3,
            max_tokens: 1200,
        });

        return completion.choices[0]?.message?.content || 'Unable to generate response.';
    }

    catch (error: any) {
        console.error(error);
        return `Error: ${error.message || 'unknown error'}`;
    }
}
