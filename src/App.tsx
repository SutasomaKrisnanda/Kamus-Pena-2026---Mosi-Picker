import { useCallback, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { CompletionPanel } from './components/CompletionPanel';
import { ConfirmResetModal } from './components/ConfirmResetModal';
import { DrawEffects } from './components/DrawEffects';
import { EditMotionsModal } from './components/EditMotionsModal';
import { FooterBar } from './components/FooterBar';
import { Ornaments } from './components/Ornaments';
import { Stage } from './components/Stage';
import { WinnerOverlay } from './components/WinnerOverlay';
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
    onFinish: engine.finishRound,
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
          onFinish={engine.finishRound}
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
