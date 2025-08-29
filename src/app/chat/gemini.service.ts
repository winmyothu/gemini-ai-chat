import { Injectable } from '@angular/core';
import { GoogleGenerativeAI, HarmBlockThreshold, HarmCategory } from '@google/generative-ai';

@Injectable({ providedIn: 'root' })
export class GeminiService {
  // TODO: Move API key to environment or backend for production!
  private apiKey = 'AIzaSyA0cSjnaZReMAwBzo1Vg50CZH2T7BH9TLI'; // Replace with environment variable or backend call
  private genAI = new GoogleGenerativeAI(this.apiKey);

  async getGeminiResponse(prompt: string): Promise<string> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        safetySettings: [
          { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
          { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
          { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
          { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
        ]
      });

      const text = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text;
      return text ?? 'No response from Gemini API.';
    } catch (error: any) {
      console.error('Gemini API error:', error);
      return `Error: Could not get response from Gemini API. ${error?.message ?? ''}`;
    }
  }
}
