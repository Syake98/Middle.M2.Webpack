import cloudRainIcon from '../public/assets/icons/cloud-rain.svg';
import cloudSnowIcon from '../public/assets/icons/cloud-snow.svg';
import sunIcon from '../public/assets/icons/sun.svg';

import rainSound from '../public/assets/sounds/rain.mp3';
import summerSound from '../public/assets/sounds/summer.mp3';
import winterSound from '../public/assets/sounds/winter.mp3';

import rainyBg from '../public/assets/rainy-bg.jpg';
import summerBg from '../public/assets/summer-bg.jpg';
import winterBg from '../public/assets/winter-bg.jpg';

import { IWeatherData } from './interfaces';

export const weatherData: IWeatherData[] = [
  {
    id: 'rain',
    icon: cloudRainIcon,
    sound: rainSound,
    bg: rainyBg,
  },
  {
    id: 'summer',
    icon: sunIcon,
    sound: summerSound,
    bg: summerBg,
  },
  {
    id: 'winter',
    icon: cloudSnowIcon,
    sound: winterSound,
    bg: winterBg,
  },
];
