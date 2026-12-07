export type Motion = {
  id: number;
  text: string;
};

export type Phase = 'idle' | 'spinning' | 'winnerFlash' | 'reveal' | 'complete';

export type RevealStage = 'number' | 'flip';

export type DrawData = {
  motions: Motion[];
  remaining: number[];
  history: number[];
  muted: boolean;
};
