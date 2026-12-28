import { NextResponse } from 'next/server';
import { EMERGENCY_CATEGORIES, getCategoryById } from '@/lib/categories';
import { classifyWithRules } from '@/lib/classify';

/**
 * POST /api/classify
 *
 * Classifies an emergency description into one of the approved KC Emergency categories.
 * - Uses deterministic rule-based fallback if AI_API_KEY is not configured or fails.
 * - Never exposes API keys to the client.
 * - Never invents agencies, phone numbers, or medical diagnoses.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const description = String(body?.description || '').slice(0, 1000).trim();
  const categoryId = String(body?.categoryId || '').trim();

  if (!description && !categoryId) {
    return NextResponse.json(
      { error: 'Provide either a category or a description.' },
      { status: 400 }
    );
  }

  // Fallback immediately when no server-side AI API key is configured
  const fallback = classifyWithRules(description, categoryId);
  const apiKey = process.env.AI_API_KEY;

  if (!apiKey || !description) {
    return NextResponse.json(fallback);
  }

  try {
    const validIds = EMERGENCY_CATEGORIES.map((c) => c.id);
    const model = process.env.AI_API_MODEL || 'gemini-2.0-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const prompt = [
      'You are an emergency incident classifier for KC Emergency in Akwa Ibom State, Nigeria.',
      `Choose strictly ONE categoryId from: ${validIds.join(', ')}.`,
      'Do NOT diagnose medical conditions. Do NOT invent agencies or phone numbers.',
      'Return valid JSON only with keys: categoryId (string), detectedLga (string or null), explanation (short 1-sentence string).',
      `User selected category: ${categoryId || 'none'}`,
      `Incident description: ${description}`,
    ].join('\n');

    const aiResponse = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.1,
        },
      }),
    });

    if (!aiResponse.ok) {
      return NextResponse.json(fallback);
    }

    const aiJson = await aiResponse.json();
    const rawText = aiJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(rawText);

    const matchedCategory = getCategoryById(parsed?.categoryId);
    if (!matchedCategory) {
      return NextResponse.json(fallback);
    }

    return NextResponse.json({
      categoryId: matchedCategory.id,
      categoryLabel: matchedCategory.label,
      agencyTypes: matchedCategory.agencyTypes,
      detectedLga:
        typeof parsed.detectedLga === 'string' ? parsed.detectedLga : null,
      explanation:
        typeof parsed.explanation === 'string'
          ? parsed.explanation.slice(0, 280)
          : fallback.explanation,
      source: 'ai',
      confidence: 'ai-assisted',
      disclaimer:
        'AI classification can be imperfect. Always confirm with official emergency responders.',
    });
  } catch {
    return NextResponse.json(fallback);
  }
}
