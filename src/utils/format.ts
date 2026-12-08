export function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatClock(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${padNumber(minutes)}:${padNumber(seconds)}`;
}
