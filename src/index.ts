import { weatherData } from './weatherData';
import { createVolumeRegulator, createWeatherButtons } from './utils';
import { IWeatherData } from './interfaces';

import './index.scss';

const root = document.querySelector('#app-container') as HTMLDivElement;

const buttonsContainer = createWeatherButtons(weatherData);

const volumeRegulator = createVolumeRegulator();
root.appendChild(buttonsContainer);

root.appendChild(volumeRegulator);

const audio = new Audio();
audio.loop = true;

let soundId: string | null = null;

buttonsContainer.addEventListener('click', (event: MouseEvent) => {
  const button = (event.target as HTMLElement).closest(
    '.button'
  ) as HTMLButtonElement | null;
  const id = button?.id;

  if (!id) {
    return;
  }

  if (soundId != id) {
    const currentWeather = weatherData.find(
      (weather: IWeatherData) => weather.id === id
    );

    if (!currentWeather) return;

    soundId = id;
    audio.pause();
    audio.src = currentWeather.sound;
    audio.play();
    root.style.backgroundImage = `url(${currentWeather.bg})`;
    return;
  }

  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});

volumeRegulator.addEventListener('input', (event: Event) => {
  audio.volume = Number((event.target as HTMLInputElement).value) / 100;
});
