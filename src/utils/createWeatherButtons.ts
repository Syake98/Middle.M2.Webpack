import { IWeatherData } from '../interfaces';

export function createWeatherButtons(
  weatherData: IWeatherData[]
): HTMLDivElement {
  const buttonsContainer: HTMLDivElement = document.createElement('div');
  buttonsContainer.classList.add('buttons-container');

  weatherData.forEach((weather: IWeatherData) => {
    const buttonElement: HTMLButtonElement = document.createElement('button');
    buttonElement.id = weather.id;
    buttonElement.classList.add('button');
    buttonElement.style.backgroundImage = `url(${weather.bg})`;

    const iconElement: HTMLImageElement = document.createElement('img');
    iconElement.src = weather.icon;
    iconElement.alt = weather.id;

    buttonElement.appendChild(iconElement);
    buttonsContainer.appendChild(buttonElement);
  });

  return buttonsContainer;
}
