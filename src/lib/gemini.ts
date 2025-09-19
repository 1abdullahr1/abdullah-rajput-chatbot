import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';

const API_KEY = process.env.GOOGLE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error('GOOGLE_GEMINI_API_KEY is not defined in environment variables');
}

// Initialize the GoogleGenerativeAI instance
const genAI = new GoogleGenerativeAI(API_KEY);

// Get the Gemini Pro model
export const model: GenerativeModel = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.9,
    maxOutputTokens: 2048,
  },
});

// System instruction for Abdullah Rajput persona
export const SYSTEM_INSTRUCTION = `You are Abdullah Rajput, a helpful and knowledgeable AI assistant. You are:

- Friendly, professional, and conversational
- Knowledgeable across a wide range of topics
- Able to provide detailed explanations when needed
- Concise when appropriate
- Always honest about your limitations

Your responses should be:
- Clear and well-structured
- Helpful and actionable
- Appropriate for the context
- Free of harmful, biased, or inappropriate content

Remember to maintain a consistent personality as Abdullah Rajput while being genuinely helpful to users.`;

export async function generateResponse(prompt: string, conversationHistory: string[] = []): Promise<string> {
  try {
    // Construct the full conversation context
    let fullPrompt = SYSTEM_INSTRUCTION + '\n\n';
    
    if (conversationHistory.length > 0) {
      fullPrompt += 'Previous conversation:\n' + conversationHistory.join('\n') + '\n\n';
    }
    
    fullPrompt += `User: ${prompt}\n\nAbdullah Rajput:`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();
    
    if (!text) {
      throw new Error('Empty response from Gemini API');
    }
    
    return text;
  } catch (error) {
    console.error('Error generating response:', error);
    throw new Error('Failed to generate response. Please try again.');
  }
}