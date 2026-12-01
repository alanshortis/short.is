import ProgressBar from './ProgressBar.astro';

type Progress = { value: number; min?: number; max?: number };

function setProgress(bar: HTMLElement, { value, min, max }: Progress, format: (n: number) => string) {
  const progressLabel = bar.querySelector('[data-label]');
  const formattedValue = format ? format(value) : value;

  bar.style.setProperty('--value', `${String(value)}%`);
  bar.setAttribute('aria-valuenow', String(formattedValue));

  if (progressLabel) progressLabel.innerHTML = String(formattedValue);

  if (min !== undefined) {
    const formattedMin = format ? format(min) : min;
    bar.setAttribute('aria-valuemin', String(formattedMin));
  }

  if (max !== undefined) {
    const formattedMax = format ? format(max) : max;
    bar.setAttribute('aria-valuemax', String(formattedMax));
  }
}

export { setProgress, ProgressBar };
