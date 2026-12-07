import { useEffect } from 'react';

type ShortcutOptions = {
  canStart: boolean;
  canFinish: boolean;
  modalOpen: boolean;
  onStart: () => void;
  onFinish: () => void;
  onEscape: () => void;
};

export function useKeyboardShortcuts({
  canStart,
  canFinish,
  modalOpen,
  onStart,
  onFinish,
  onEscape,
}: ShortcutOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onEscape();
        return;
      }

      if (event.repeat) {
        return;
      }

      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

      if (modalOpen || isTyping) {
        return;
      }

      if (event.code === 'Space' && canStart) {
        event.preventDefault();
        onStart();
        return;
      }

      if (event.key === 'Enter' && canFinish) {
        event.preventDefault();
        onFinish();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canFinish, canStart, modalOpen, onEscape, onFinish, onStart]);
}
