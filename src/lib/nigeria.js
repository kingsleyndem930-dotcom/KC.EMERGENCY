/**
 * All 36 Nigerian states plus the Federal Capital Territory (FCT).
 * Used to support nationwide emergency agency discovery across Nigeria.
 */
export const NIGERIA_STATES = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'FCT (Abuja)',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];

export function detectNigeriaState(text = '') {
  const lower = String(text || '').toLowerCase();
  if (!lower) return null;
  if (lower.includes('abuja') || lower.includes('fct')) {
    return 'FCT (Abuja)';
  }
  for (const state of NIGERIA_STATES) {
    if (state === 'FCT (Abuja)') continue;
    if (lower.includes(state.toLowerCase())) {
      return state;
    }
  }
  return null;
}
