import ProgressBar from './ProgressBar.astro';

type Progress = { value: number; min?: number; max?: number };

const setProgress = (bar: HTMLElement, { value, min, max }: Progress, suffix: string = '') => {
  const progressLabel = bar.querySelector('[data-label]');

  bar.style.setProperty('--value', `${String(value)}%`);
  bar.setAttribute('aria-valuenow', String(value));

  if (progressLabel) progressLabel.innerHTML = `${String(value)}${suffix}`;

  if (min !== undefined) {
    bar.setAttribute('aria-valuenmin', String(min));
  }

  if (max !== undefined) {
    bar.setAttribute('aria-valuenmax', String(max));
  }
};

export { setProgress, ProgressBar };
