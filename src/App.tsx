import { useCallback, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { CompletionPanel } from './components/CompletionPanel';
import { ConfirmResetModal } from './components/ConfirmResetModal';
import { DrawEffects } from './components/DrawEffects';
import { EditMotionsModal } from './components/EditMotionsModal';
import { FooterBar } from './components/FooterBar';
import { Ornaments } from './components/Ornaments';
import { Stage } from './components/Stage';
import { TurnTimerOverlay } from './components/TurnTimerOverlay';
import { WinnerOverlay } from './components/WinnerOverlay';
import { CANDIDATE_TURN_SECONDS } from './data/segment3';
import { useDrawEngine } from './hooks/useDrawEngine';
import { useFullscreen } from './hooks/useFullscreen';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { cn } from './utils/cn';

export default function App() {
  const engine = useDrawEngine();
  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const [editOpen, setEditOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const spotlightActive = engine.phase === 'spinning' || engine.phase === 'winnerFlash';
  const timerActive = engine.phase === 'turn1' || engine.phase === 'turn2';
  const turnPosition: 1 | 2 | null =
    engine.phase === 'turn1' ? 1 : engine.phase === 'turn2' ? 2 : null;
  const activeCandidate = turnPosition === null ? null : engine.turnOrder[turnPosition - 1];

  const closeModals = useCallback(() => {
    setEditOpen(false);
    setResetOpen(false);
  }, []);

  const openEdit = useCallback(() => {
    if (engine.canEdit) {
      setEditOpen(true);
    }
  }, [engine.canEdit]);

  const requestReset = useCallback(() => {
    if (engine.canReset) {
      setResetOpen(true);
    }
  }, [engine.canReset]);

  const confirmReset = useCallback(() => {
    engine.resetDraw();
    setResetOpen(false);
  }, [engine]);

  useKeyboardShortcuts({
    canStart: engine.canStart,
    canFinish: engine.phase === 'reveal' && engine.revealReady && !engine.isClosing,
    modalOpen: editOpen || resetOpen,
    onStart: engine.startDraw,
    onFinish: engine.beginTurns,
    onEscape: closeModals,
  });

  return (
    <div className="relative flex h-[100dvh] w-screen flex-col overflow-hidden bg-parchment text-ink">
      <Ornaments />

      <AppHeader
        muted={engine.muted}
        onToggleMute={engine.toggleMute}
        onEdit={openEdit}
        editDisabled={!engine.canEdit}
        roundNumber={engine.roundNumber}
        isFullscreen={isFullscreen}
        onToggleFullscreen={() => void toggleFullscreen()}
      />

      <main
        className={cn(
          'relative flex min-h-0 flex-1 flex-col px-3 pb-0.5 pt-1.5 sm:px-4 xl:px-7',
          spotlightActive ? 'z-50' : 'z-10',
        )}
      >
        {engine.phase === 'complete' ? (
          <CompletionPanel history={engine.history} onRestart={engine.resetDraw} />
        ) : (
          <Stage
            remaining={engine.remaining}
            history={engine.history}
            activeId={engine.activeId}
            phase={engine.phase}
            canStart={engine.canStart}
            canReset={engine.canReset}
            isBusy={engine.isBusy}
            onStart={engine.startDraw}
            onReset={requestReset}
          />
        )}
      </main>

      <FooterBar phase={engine.phase} />

      <DrawEffects active={spotlightActive} activeId={engine.activeId} />

      {engine.phase === 'reveal' && engine.winnerId !== null && (
        <WinnerOverlay
          winnerId={engine.winnerId}
          motionText={engine.selectedMotion?.text ?? ''}
          stage={engine.revealStage}
          ready={engine.revealReady}
          closing={engine.isClosing}
          roundNumber={engine.roundNumber}
          turnOrder={engine.turnOrder}
          onStartTurns={engine.beginTurns}
        />
      )}

      {timerActive && engine.winnerId !== null && turnPosition !== null && activeCandidate !== null && (
        <TurnTimerOverlay
          key={`${engine.roundNumber}-${engine.phase}`}
          roundNumber={engine.roundNumber}
          motionId={engine.winnerId}
          motionText={engine.selectedMotion?.text ?? ''}
          candidate={activeCandidate}
          turnPosition={turnPosition}
          durationSeconds={CANDIDATE_TURN_SECONDS}
          closing={engine.isClosing}
          onNext={engine.nextTurn}
          onPrev={engine.previousTurn}
          onBack={engine.backToModerator}
        />
      )}

      {editOpen && (
        <EditMotionsModal
          motions={engine.motions}
          remaining={engine.remaining}
          onClose={() => setEditOpen(false)}
          onSave={engine.saveMotions}
        />
      )}

      {resetOpen && (
        <ConfirmResetModal
          completedRounds={engine.history.length}
          onCancel={() => setResetOpen(false)}
          onConfirm={confirmReset}
        />
      )}

      <div className="sr-only" role="status" aria-live="polite">
        {engine.announcement}
      </div>
    </div>
  );
}
