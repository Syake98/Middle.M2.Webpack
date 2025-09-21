export function createVolumeRegulator(): HTMLInputElement {
  const volumeRegulator: HTMLInputElement = document.createElement('input');
  volumeRegulator.classList.add('volume-regulator');
  volumeRegulator.type = 'range';
  return volumeRegulator;
}
