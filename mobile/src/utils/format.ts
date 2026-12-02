function compact(value: number, suffix: string): string {
  return `${value.toFixed(1).replace(/\.0$/, '')}${suffix}`;
}

export function fmtCount(n: number): string {
  if (!Number.isFinite(n)) return '0';
  const value = Math.round(n);
  const abs = Math.abs(value);
  if (abs < 1_000) return String(value);
  // Thresholds sit just below the next unit so 999_950 reads as "1M"
  // instead of the confusing "1000K".
  if (abs < 999_950) return compact(value / 1_000, 'K');
  if (abs < 999_950_000) return compact(value / 1_000_000, 'M');
  return compact(value / 1_000_000_000, 'B');
}

export function timeAgoFromISO(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const secs = Math.max(0, Math.floor((Date.now() - then) / 1000));
  if (secs < 60) return 'now';
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 52) return `${weeks}w ago`;
  return `${Math.floor(days / 365)}y ago`;
}

export function watchersLabel(n: number): string {
  if (n <= 0) return '0';
  return fmtCount(n);
}
