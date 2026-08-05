// src/lib/services/ai-service.ts
import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Anthropic from '@anthropic-ai/sdk';

interface ClinicalInput {
  symptoms: string;
  observations: string;
  medicalHistory?: string;
}

interface ClinicalOutput {
  diagnosis: string;
  recommendations: string;
  medications: string;
  followUp: string;
  confidence: number;
}

export class AIClinicalService {
  private openai: OpenAI;
  private gemini: GoogleGenerativeAI;
  private claude: Anthropic;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY!,
    });
    
    this.gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    
    this.claude = new Anthropic({
      apiKey: process.env.CLAUDE_API_KEY!,
    });
  }

  async generateClinicalNotes(input: ClinicalInput, provider: 'openai' | 'gemini' | 'claude' = 'openai'): Promise<ClinicalOutput> {
    switch (provider) {
      case 'openai':
        return this.generateWithOpenAI(input);
      case 'gemini':
        return this.generateWithGemini(input);
      case 'claude':
        return this.generateWithClaude(input);
      default:
        return this.generateWithOpenAI(input);
    }
  }

  private async generateWithOpenAI(input: ClinicalInput): Promise<ClinicalOutput> {
    const prompt = this.buildPrompt(input);

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an experienced medical professional assisting with clinical documentation. Provide accurate, evidence-based clinical notes.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 1000,
    });

    return this.parseResponse(response.choices[0].message.content || '');
  }

  private async generateWithGemini(input: ClinicalInput): Promise<ClinicalOutput> {
    const prompt = this.buildPrompt(input);
    const model = this.gemini.getGenerativeModel({ model: 'gemini-pro' });
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    return this.parseResponse(response.text());
  }

  private async generateWithClaude(input: ClinicalInput): Promise<ClinicalOutput> {
    const prompt = this.buildPrompt(input);
    
    const response = await this.claude.messages.create({
      model: 'claude-3-opus-20240229',
      max_tokens: 1000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    return this.parseResponse(response.content[0].type);
  }

  async improveNotes(currentNotes: string, instruction: string): Promise<string> {
    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a medical documentation specialist. Improve the provided clinical notes based on instructions.',
        },
        {
          role: 'user',
          content: `Current Notes:\n${currentNotes}\n\nImprovement Request: ${instruction}`,
        },
      ],
      temperature: 0.3,
    });

    return response.choices[0].message.content || currentNotes;
  }

  async summarizeConsultation(notes: string): Promise<string> {
    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'Create a concise clinical summary of the consultation.',
        },
        {
          role: 'user',
          content: notes,
        },
      ],
      temperature: 0.3,
      max_tokens: 300,
    });

    return response.choices[0].message.content || '';
  }

  private buildPrompt(input: ClinicalInput): string {
    return `
      Based on the following clinical information, provide:
      1. Likely diagnosis or differential diagnoses
      2. Treatment recommendations
      3. Suggested medications (if applicable)
      4. Follow-up plan
      5. Confidence level (percentage)

      Symptoms: ${input.symptoms}
      Observations: ${input.observations}
      ${input.medicalHistory ? `Medical History: ${input.medicalHistory}` : ''}

      Please format the response as JSON with the following structure:
      {
        "diagnosis": "",
        "recommendations": "",
        "medications": "",
        "followUp": "",
        "confidence": 0
      }
    `;
  }

  private parseResponse(response: string): ClinicalOutput {
    try {
      // Extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Error parsing AI response:', error);
    }

    // Fallback parsing
    return {
      diagnosis: '',
      recommendations: '',
      medications: '',
      followUp: '',
      confidence: 0,
    };
  }
}