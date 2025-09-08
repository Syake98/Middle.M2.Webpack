export function createVolumeRegulator() {
  const volumeRegulator = document.createElement('input');
  volumeRegulator.classList.add('volume-regulator');
  volumeRegulator.type = 'range';
  return volumeRegulator;
}
