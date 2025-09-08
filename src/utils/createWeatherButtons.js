export function createWeatherButtons(weatherData) {
  const buttonsContainer = document.createElement('div');
  buttonsContainer.classList.add('buttons-container');

  weatherData.forEach(weather => {
    const buttonElement = document.createElement('button');
    buttonElement.id = weather.id;
    buttonElement.classList.add('button');
    buttonElement.style.backgroundImage = `url(${weather.bg})`;

    const iconElement = document.createElement('img');
    iconElement.src = weather.icon;
    iconElement.alt = weather.id;

    buttonElement.appendChild(iconElement);
    buttonsContainer.appendChild(buttonElement);
  });

  return buttonsContainer;
}
