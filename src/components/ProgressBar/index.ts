import ProgressBar from './ProgressBar.astro';

type Progress = { value: number; min?: number; max?: number };

function toPercent(value: number, min = 0, max = 100): number {
  const span = max - min;
  if (!Number.isFinite(value) || !Number.isFinite(min) || !Number.isFinite(max) || span <= 0) {
    return 0;
  }

  const pct = ((value - min) / span) * 100;
  return Math.min(100, Math.max(0, pct));
}

function setProgress(
  bar: HTMLElement,
  { value, min = 0, max = 100 }: Progress,
  format?: (n: number) => string
) {
  const progressLabel = bar.querySelector('[data-label]');
  const formattedValue = format ? format(value) : value;
  const percent = toPercent(value, min, max);

  bar.style.setProperty('--value', `${percent}%`);
  bar.setAttribute('aria-valuenow', String(formattedValue));

  if (progressLabel) progressLabel.textContent = String(formattedValue);

  const formattedMin = format ? format(min) : min;
  bar.setAttribute('aria-valuemin', String(formattedMin));

  const formattedMax = format ? format(max) : max;
  bar.setAttribute('aria-valuemax', String(formattedMax));
}

export { setProgress, ProgressBar };
