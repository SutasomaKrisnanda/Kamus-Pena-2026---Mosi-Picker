export type Motion = {
  id: number;
  text: string;
};

export type CandidateId = 1 | 2;

export type Phase =
  | 'idle'
  | 'spinning'
  | 'winnerFlash'
  | 'reveal'
  | 'turn1'
  | 'turn2'
  | 'complete';

export type RevealStage = 'number' | 'flip';

export type DrawData = {
  motions: Motion[];
  remaining: number[];
  history: number[];
  muted: boolean;
};
