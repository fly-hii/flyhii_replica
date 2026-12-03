import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const processedMessages = messages.map(msg => {
      if (Array.isArray(msg.content)) {
        return {
          ...msg,
          content: msg.content.map(part => {
            if (part.type === 'image' && typeof part.image === 'string') {
              return { type: 'image', image: new URL(part.image) };
            }
            return part;
          })
        };
      }
      return msg;
    });

    const result = await streamText({
      model: google('gemini-2.5-flash'),
      system: "You are Flyhii 2.0, a highly intelligent and helpful AI assistant built by Flyhii Solutions. You provide clear, concise, and accurate answers. Be polite and professional. If this is the first message in the conversation, always start your response by greeting the user and introducing yourself as Flyhii 2.0, then answer their query.",
      messages: processedMessages,
    });
    return result.toTextStreamResponse();
  } catch (error) {
    console.error("API Route Error:", error);
    return new Response(JSON.stringify({ error: error.message || error.toString() }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
