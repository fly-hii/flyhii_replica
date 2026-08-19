const { streamText } = require('ai');
const { google } = require('@ai-sdk/google');
const res = streamText({ model: google('gemini-1.5-pro-latest'), prompt: 'hello' });
let currentObj = res;
let methods = new Set();
while (currentObj = Reflect.getPrototypeOf(currentObj)) {
  Object.getOwnPropertyNames(currentObj).forEach(m => methods.add(m));
}
console.log(Array.from(methods));


