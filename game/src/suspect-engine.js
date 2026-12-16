/**
 * THE RESTORER'S LEDGER — Suspect Deduction & Forensic Signature Engine
 *
 * Each painting's slips are weighted toward one primary forger (60%+ signature slips)
 * plus red-herring slips from rival techniques. As the player logs slips into the ledger,
 * this engine calculates real-time suspect likelihoods, 4-pip forensic progress meters,
 * and final accusation scoring.
 */

import { FORGERY_TYPES, SUSPECTS } from './constants.js';

const TYPE_TO_SUSPECT = new Map(FORGERY_TYPES.map((t) => [t.id, t.suspectId]));

/** Compute suspect confidence cards from currently logged (found & un-erased) slips. */
export function evaluateSuspects(slips) {
  const activeFound = slips.filter((s) => s.found);
  const counts = Object.fromEntries(SUSPECTS.map((s) => [s.id, 0]));
  for (const slip of activeFound) {
    const owner = TYPE_TO_SUSPECT.get(slip.type) || slip.suspectHint || 'moretti';
    counts[owner] = (counts[owner] || 0) + 1;
  }

  // Smooth Bayesian-like posterior with mild prior so cards remain informative early on
  const prior = 0.65;
  const weights = SUSPECTS.map((s) => ({
    suspect: s,
    hits: counts[s.id],
    weight: prior + counts[s.id] * 2.2,
  }));
  const totalWeight = weights.reduce((acc, w) => acc + w.weight, 0);
  const maxHits = Math.max(0, ...weights.map((w) => w.hits));

  return weights.map((entry) => {
    const pct = Math.round((entry.weight / totalWeight) * 100);
    const pips = Math.min(4, entry.hits);
    const isLeading = maxHits > 0 && entry.hits === maxHits;
    return {
      ...entry.suspect,
      hits: entry.hits,
      pips,
      confidence: pct,
      isLeading,
    };
  });
}

/** Build detailed breakdown of slip distribution across all 4 suspects for the verdict screen. */
export function buildVerdictBreakdown(painting, slips, accusedId) {
  const profiles = evaluateSuspects(slips);
  const actual = SUSPECTS.find((s) => s.id === painting.suspect) || SUSPECTS[0];
  const accused = SUSPECTS.find((s) => s.id === accusedId) || actual;
  const correct = accused.id === actual.id;
  const totalSlips = slips.length;
  const matchingSlips = slips.filter((s) => TYPE_TO_SUSPECT.get(s.type) === actual.id).length;

  return {
    correct,
    actual,
    accused,
    profiles,
    totalSlips,
    matchingSlips,
    signatureShare: Math.round((matchingSlips / Math.max(1, totalSlips)) * 100),
    bonusPoints: correct ? 1500 : 0,
  };
}
