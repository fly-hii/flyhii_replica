const { streamText } = require('ai');
const { google } = require('@ai-sdk/google');
const res = streamText({ model: google('gemini-1.5-pro-latest'), prompt: 'hello' });
console.log(Object.keys(res));
