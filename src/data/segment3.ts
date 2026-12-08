import type { CandidateId } from '../types';

export const CANDIDATE_TURN_SECONDS = 120;

export const CANDIDATE_LABELS: Record<CandidateId, string> = {
  1: 'CALON NOMOR URUT 1',
  2: 'CALON NOMOR URUT 2',
};

const ODD_ROUND_ORDER: readonly [CandidateId, CandidateId] = [1, 2];
const EVEN_ROUND_ORDER: readonly [CandidateId, CandidateId] = [2, 1];

/**
 * Giliran pertama bergantung pada nomor ronde mosi:
 * ronde ganjil dimulai Calon 1, ronde genap dimulai Calon 2.
 */
export function getCandidateOrder(roundNumber: number): readonly [CandidateId, CandidateId] {
  return roundNumber % 2 === 1 ? ODD_ROUND_ORDER : EVEN_ROUND_ORDER;
}
