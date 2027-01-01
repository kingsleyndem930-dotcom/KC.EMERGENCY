'use client';

import { useState } from 'react';
import { EMERGENCY_CATEGORIES, AKWA_IBOM_LGAS } from '@/lib/categories';
import { NIGERIA_STATES } from '@/lib/nigeria';
import { SAMPLE_AGENCIES } from '@/lib/agencies';
import { classifyWithRules } from '@/lib/classify';
import { matchAgencies } from '@/lib/matching';
import AgencyCard from '@/components/AgencyCard';
import ContactAllPanel from '@/components/ContactAllPanel';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [description, setDescription] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedLga, setSelectedLga] = useState('');
  const [coords, setCoords] = useState(null);
  const [locationStatus, setLocationStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [classification, setClassification] = useState(null);
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleRequestLocation = () => {
    setErrorMessage('');
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationStatus(
        'Location is not supported by this browser. Please choose your LGA manually.'
      );
      return;
    }

    setLocationStatus('Requesting your location...');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationStatus('Location captured for nearby agency matching.');
      },
      () => {
        setLocationStatus(
          'Location permission was denied or unavailable. Please select your LGA manually below.'
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!selectedCategory && !description.trim()) {
      setErrorMessage(
        'Please select an emergency category or briefly describe the situation.'
      );
      return;
    }

    setLoading(true);
    let resultClassification = null;

    try {
      const response = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: description.trim(),
          categoryId: selectedCategory,
        }),
      });

      if (response.ok) {
        resultClassification = await response.json();
      } else {
        resultClassification = classifyWithRules(description, selectedCategory);
      }
    } catch {
      // Safe deterministic fallback if offline or API fails
      resultClassification = classifyWithRules(description, selectedCategory);
    }

    const effectiveState = selectedState || resultClassification.detectedState || '';
    const effectiveLga = selectedLga || resultClassification.detectedLga || '';
    const matched = matchAgencies({
      agencies: SAMPLE_AGENCIES,
      categoryId: resultClassification.categoryId,
      state: effectiveState,
      lga: effectiveLga,
      coords,
    });

    setClassification(resultClassification);
    setResults(matched);
    setHasSearched(true);
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-2 md:p-8">
          <div className="flex justify-center">
            <img
              src="/images/krystalcare-logo.jpg"
              alt="Krystalcare — We Care"
              className="max-h-72 w-auto rounded-xl object-contain"
            />
          </div>
          <div>
            <p className="inline-block rounded-full bg-emergency-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
              Guest Access — No Login Required
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
              Find Emergency Help Anywhere in Nigeria
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Select an emergency category or describe what is happening in plain
              language. KC Emergency covers all 36 states and the FCT (Abuja) to
              help you find suitable nearby response agencies.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Emergency report form"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-brand-900">
              1. Select an emergency category
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Choose the closest match, or describe the situation below.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {EMERGENCY_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedCategory(isSelected ? '' : category.id)
                    }
                    className={`min-h-[64px] rounded-xl border px-3 py-2.5 text-left transition ${
                      isSelected
                        ? 'border-emergency-600 bg-emergency-50 text-emergency-800 ring-1 ring-emergency-600'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-brand-500 hover:bg-white'
                    }`}
                  >
                    <span className="block text-sm font-semibold">
                      {category.shortLabel}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] leading-snug ${
                        isSelected ? 'text-emergency-700' : 'text-slate-500'
                      }`}
                    >
                      {category.agencyTypes.join(' • ')}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedCategory && (() => {
              const activeCat = EMERGENCY_CATEGORIES.find(
                (c) => c.id === selectedCategory
              );
              if (!activeCat) return null;
              const previewAgencies = matchAgencies({
                agencies: SAMPLE_AGENCIES,
                categoryId: activeCat.id,
                state: selectedState,
                lga: selectedLga,
                coords,
              });
              return (
                <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-4">
                  <p className="text-sm font-bold text-brand-900">
                    Responding agencies for {activeCat.label}:
                  </p>
                  <p className="mt-1 text-xs text-slate-700">
                    {activeCat.agencyTypes.join(', ')}
                  </p>
                  <ul className="mt-2.5 space-y-1 text-xs text-slate-800">
                    {previewAgencies.length > 0 ? (
                      previewAgencies.map((agency) => (
                        <li key={agency.id} className="flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold">{agency.name}</span>
                          <span className="text-slate-500">
                            ({agency.agencyType} — {agency.lga}, {agency.state})
                          </span>
                        </li>
                      ))
                    ) : (
                      <li className="text-amber-900">
                        No sample agency record matches this category yet.
                      </li>
                    )}
                  </ul>
                </div>
              );
            })()}
          </div>

          <div>
            <label
              htmlFor="emergency-description"
              className="block text-lg font-bold text-brand-900"
            >
              2. Describe what is happening (optional if category selected)
            </label>
            <textarea
              id="emergency-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Example: Car accident near Uyo plaza, two people injured..."
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-700"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="state-select"
                className="block text-sm font-bold text-brand-900"
              >
                3. Select State (Nigeria)
              </label>
              <select
                id="state-select"
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedLga('');
                }}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-700"
              >
                <option value="">All States / Not sure</option>
                {NIGERIA_STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="lga-input"
                className="block text-sm font-bold text-brand-900"
              >
                LGA / City / Area
              </label>
              {selectedState === 'Akwa Ibom' ? (
                <select
                  id="lga-input"
                  value={selectedLga}
                  onChange={(e) => setSelectedLga(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-700"
                >
                  <option value="">All Akwa Ibom LGAs</option>
                  {AKWA_IBOM_LGAS.map((lga) => (
                    <option key={lga} value={lga}>
                      {lga}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="lga-input"
                  type="text"
                  value={selectedLga}
                  onChange={(e) => setSelectedLga(e.target.value)}
                  placeholder="Enter LGA, city, or landmark"
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-700"
                />
              )}
            </div>

            <div className="flex flex-col justify-end">
              <button
                type="button"
                onClick={handleRequestLocation}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-brand-700 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-100"
              >
                {coords ? 'Location Captured (Update)' : 'Use My Current Location'}
              </button>
              {locationStatus && (
                <p className="mt-1.5 text-xs text-slate-600" role="status">
                  {locationStatus}
                </p>
              )}
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-lg border border-emergency-600 bg-emergency-50 px-4 py-3 text-sm font-medium text-emergency-800"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-emergency-600 px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-emergency-700 disabled:opacity-60 sm:w-auto"
          >
            {loading ? 'Finding Suitable Agencies...' : 'Find Emergency Agencies'}
          </button>
        </form>
      </section>

      {hasSearched && classification && (
        <section aria-live="polite" className="space-y-4">
          <div className="rounded-xl border border-brand-100 bg-brand-50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-brand-900">
                Matched Category: {classification.categoryLabel}
              </h2>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                Method: {classification.source === 'ai' ? 'AI Assisted' : 'Rule-based fallback'}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-800">
              {classification.explanation}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {classification.disclaimer}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-brand-900">
              Matching Agencies ({results.length})
            </h2>
            <span className="text-xs font-medium text-slate-500">
              Sample directory — verify contacts before launch
            </span>
          </div>

          <ContactAllPanel
            agencies={results}
            categoryLabel={classification.categoryLabel}
            description={description}
            locationText={[
              selectedLga || classification.detectedLga,
              selectedState || classification.detectedState,
            ]
              .filter(Boolean)
              .join(', ')}
          />

          {results.length === 0 ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-950">
              <p className="font-bold">
                No verified local agency record found for{' '}
                {selectedLga || classification.detectedLga || 'this exact area'}.
              </p>
              <p className="mt-1.5">
                We did not list distant nationwide head offices as if they were
                inside your area. Add verified local stations (such as police
                divisions, fire stations, and hospitals) for this LGA/city to
                Supabase so they appear here.
              </p>
              <a
                href="tel:112"
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emergency-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emergency-700"
              >
                Emergency Fallback: Call 112 (Toll-Free)
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {results.map((agency) => (
                <AgencyCard key={agency.id} agency={agency} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
