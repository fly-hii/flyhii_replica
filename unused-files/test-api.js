const { streamText } = require('ai');
const { google } = require('@ai-sdk/google');
process.env.GOOGLE_GENERATIVE_AI_API_KEY = process.argv[2];

async function test() {
  try {
    const result = await streamText({
      model: google('gemini-3.5-flash'),
      system: "You are Flyhii 2.0...",
      messages: [{role: 'user', content: 'hello'}]
    });
    
    const response = result.toTextStreamResponse();
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      console.log("Chunk:", decoder.decode(value));
    }
  } catch(e) {
    console.error("ACTUAL ERROR:", e.message || e);
  }
}
test().catch(console.error);
