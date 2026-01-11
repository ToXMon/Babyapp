import { NextRequest, NextResponse } from 'next/server';
import { LITTLEVOICES_SYSTEM_PROMPT, Language, AgeGroup } from '@/lib/constants';

interface GenerateRequest {
  prompt: string;
  language: Language;
  ageGroup: AgeGroup;
}

const LANGUAGE_NAMES: Record<Language, string> = {
  'en': 'English',
  'yo': 'Yoruba',
  'pt-PT': 'European Portuguese',
};

const AGE_DESCRIPTIONS: Record<AgeGroup, string> = {
  'newborn': 'Newborn (0-6 months) - very gentle, soothing, minimal stimulation',
  'infant': 'Infant (6-12 months) - simple sounds, basic rhythms, interactive',
  'toddler': 'Toddler (1-3 years) - playful, educational, more complex vocabulary',
};

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { prompt, language, ageGroup } = body;

    // Validate input
    if (!prompt || !language || !ageGroup) {
      return NextResponse.json(
        { error: 'Missing required fields: prompt, language, ageGroup' },
        { status: 400 }
      );
    }

    const apiKey = process.env.VENICE_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Venice API key not configured' },
        { status: 500 }
      );
    }

    // Construct the user message with context
    const userMessage = `
Language: ${LANGUAGE_NAMES[language]}
Age Group: ${AGE_DESCRIPTIONS[ageGroup]}

Caregiver Request: ${prompt}

Please generate appropriate content following the ReAct framework and templates in your system instructions. Output the full performance script with caregiver notes.
`;

    // Call Venice AI API using native fetch
    const response = await fetch('https://api.venice.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b',
        messages: [
          {
            role: 'system',
            content: LITTLEVOICES_SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = (errorData as { error?: { message?: string } })?.error?.message || 'Failed to generate content';
      return NextResponse.json(
        { error: errorMessage },
        { status: response.status }
      );
    }

    const data = await response.json();
    const generatedContent = data.choices?.[0]?.message?.content;

    if (!generatedContent) {
      return NextResponse.json(
        { error: 'No content generated from AI' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      content: generatedContent,
      metadata: {
        language,
        ageGroup,
        timestamp: new Date().toISOString(),
      },
    });

  } catch (error) {
    console.error('Generation error:', error);
    
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
