import { weatherData } from './weatherData';
import { createVolumeRegulator, createWeatherButtons } from './utils';

import './index.scss';

const root = document.querySelector('#app-container');

const buttonsContainer = createWeatherButtons(weatherData);

const volumeRegulator = createVolumeRegulator();
root.appendChild(buttonsContainer);

root.appendChild(volumeRegulator);

const audio = new Audio();
audio.loop = true;

let soundId = null;

buttonsContainer.addEventListener('click', event => {
  const button = event.target.closest('.button');
  const id = button?.id;

  if (!id) {
    return;
  }

  if (soundId != id) {
    const currentWeather = weatherData.find(weather => weather.id === id);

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

volumeRegulator.addEventListener('input', ({ target: { value } }) => {
  audio.volume = Number(value) / 100;
});
