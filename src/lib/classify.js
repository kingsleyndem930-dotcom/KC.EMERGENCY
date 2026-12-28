import { EMERGENCY_CATEGORIES, AKWA_IBOM_LGAS } from './categories';
import { detectNigeriaState } from './nigeria';

/**
 * Deterministic rule-based classifier used as a safe fallback
 * whenever the AI API is unavailable, unconfigured, or returns invalid data.
 */
export function classifyWithRules(description = '', selectedCategoryId = '') {
  const text = String(description || '').toLowerCase().trim();

  let bestCategory = EMERGENCY_CATEGORIES.find((c) => c.id === selectedCategoryId) || null;
  let bestScore = bestCategory ? 2 : 0;

  if (text.length > 0) {
    for (const cat of EMERGENCY_CATEGORIES) {
      if (cat.id === 'other') continue;
      let score = 0;
      for (const kw of cat.keywords) {
        if (text.includes(kw)) {
          score += kw.includes(' ') ? 2 : 1;
        }
      }
      if (cat.id === selectedCategoryId) {
        score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestCategory = cat;
      }
    }
  }

  if (!bestCategory) {
    bestCategory = EMERGENCY_CATEGORIES.find((c) => c.id === 'other');
  }

  // Extract any mentioned Nigerian state or Akwa Ibom LGA (non-sensitive location hint)
  const detectedState = detectNigeriaState(text);
  let detectedLga = null;
  for (const lga of AKWA_IBOM_LGAS) {
    if (text.includes(lga.toLowerCase())) {
      detectedLga = lga;
      break;
    }
  }

  return {
    categoryId: bestCategory.id,
    categoryLabel: bestCategory.label,
    agencyTypes: bestCategory.agencyTypes,
    detectedState,
    detectedLga,
    explanation: `Matched to ${bestCategory.label} based on your ${
      selectedCategoryId ? 'selection and ' : ''
    }description. Recommended agency types: ${bestCategory.agencyTypes.join(', ')}.`,
    source: 'rules-fallback',
    confidence: bestScore >= 3 ? 'medium' : 'low',
    disclaimer:
      'Automated classification can be imperfect. Always confirm with official emergency responders.',
  };
}
