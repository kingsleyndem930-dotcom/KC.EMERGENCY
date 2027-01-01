/**
 * Calculates distance in kilometers between two lat/lng points using Haversine formula.
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  if (
    typeof lat1 !== 'number' ||
    typeof lon1 !== 'number' ||
    typeof lat2 !== 'number' ||
    typeof lon2 !== 'number'
  ) {
    return null;
  }
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Matches agencies using:
 * 1. Responsibility for the emergency category
 * 2. Service coverage (LGA match)
 * 3. Distance from incident location (when reliable coordinates exist)
 * 4. Verification status (verified ranks above unverified/sample)
 *
 * Does NOT force 3 results if fewer suitable matches exist.
 */
export function matchAgencies({
  agencies = [],
  categoryId,
  state = '',
  lga = '',
  coords = null,
  strictLocal = true,
}) {
  const normalizedState = String(state || '').trim().toLowerCase();
  const normalizedLga = String(lga || '').trim().toLowerCase();

  const statusScore = {
    verified: 100,
    unverified: 25,
    sample: 10,
    outdated: 5,
    suspended: -1000,
  };

  const candidates = agencies
    .filter((agency) => agency.verificationStatus !== 'suspended')
    .filter((agency) => {
      if (!categoryId || categoryId === 'other') return true;
      return agency.categoryIds.includes(categoryId);
    })
    .map((agency) => {
      const distanceKm =
        coords && agency.latitude != null && agency.longitude != null
          ? calculateDistanceKm(
              coords.latitude,
              coords.longitude,
              agency.latitude,
              agency.longitude
            )
          : null;

      const isNationwide =
        !agency.state || agency.state.toLowerCase() === 'nationwide';

      const servesState =
        !isNationwide &&
        normalizedState &&
        agency.state &&
        (agency.state.toLowerCase() === normalizedState ||
          (normalizedState === 'fct (abuja)' &&
            agency.state.toLowerCase().includes('abuja')));

      const servesLga =
        !isNationwide &&
        normalizedLga &&
        (agency.lga.toLowerCase().includes(normalizedLga) ||
          (agency.serviceArea || []).some((area) =>
            area.toLowerCase().includes(normalizedLga)
          ));

      let score = statusScore[agency.verificationStatus] ?? 0;
      if (!isNationwide && (servesState || servesLga || (distanceKm !== null && distanceKm <= 20))) {
        score += 120;
      }
      if (servesLga) score += 80;
      if (servesState) score += 40;
      if (distanceKm !== null) {
        score += Math.max(0, 60 - distanceKm);
      }
      if (isNationwide) {
        score -= 20;
      }

      return {
        ...agency,
        distanceKm,
        isNationwide,
        matchTier: servesLga
          ? 'Local Unit (Exact Area)'
          : servesState || (distanceKm !== null && distanceKm <= 20)
            ? 'Nearby State/Regional Unit'
            : 'Nationwide Fallback',
        servesState: Boolean(servesState),
        servesLga: Boolean(servesLga),
        matchScore: score,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);

  // If the user gave a specific LGA/area (e.g. "Yaba"), return ONLY local units in that area
  if (strictLocal && normalizedLga) {
    return candidates.filter(
      (a) => a.servesLga || (a.distanceKm !== null && a.distanceKm <= 20)
    );
  }

  return candidates;
}
