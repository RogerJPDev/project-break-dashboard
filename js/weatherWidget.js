const API_KEY = '387897b9848e4aeca52193335262611';
const FALLBACK_CITY = {
    query: 'Barcelona',
    name: 'Barcelona, España',
}

function getCoordinates() {
    return new Promise((resolve, reject)=>{
        if(!navigator.geolocation){
            reject(new Error("Tu localización no esta disponible"));
            return;
        }
    navigator.geolocation.getCurrentPosition(
        (position) => resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
        }),
        (error) => reject(new Error(error.message)),
        {timeout: 10000}
    );
    });
}

async function getCity(lat, lon){
    const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2&zoom=14&accept-language=es`;

    const response = await fetch(nominatimUrl);
    if(!response.ok) throw new Error(`Error http: ${response.status}`);
    const data = await response.json();
    const address = data.address;
    const city = address.city || address.town || address.village || address.borough;
    const country = address.country;

    if (!city) throw new Error("No encontramos tu ciudad");
    return { city, country };
}

async function getLocation(){
    try {
        const { lat, lon } = await getCoordinates();
        const { city, country } = await getCity(lat, lon);
        return {
            query: city,
            name: country ? `${city}, ${country}` : city,
        };
    } catch (error) {
        console.error(error);
        throw new Error('Ubicación desconocida');
    }
}

async function getWeather(query) {
  const q = encodeURIComponent(query);
  const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${q}&days=1&lang=es`);

  if (!response.ok) throw new Error(`Error http: ${response.status}`);

  return response.json();
}

function createWeather(data, cityName){
    const { current, forecast } = data;

    const icon = document.getElementById('weather-icon');
    icon.src = `https:${current.condition.icon}`;
    icon.alt = current.condition.text;

    document.getElementById('weather-temp').textContent = `${current.temp_c.toFixed(1)}°`;
    document.getElementById('weather-city').textContent = cityName;
    document.getElementById('weather-condition').textContent = current.condition.text;

    document.getElementById('weather-precip').textContent = `Precipitaciones: ${current.precip_mm} mm`;
    document.getElementById('weather-humidity').textContent = `Humedad: ${current.humidity}%`;
    document.getElementById('weather-wind').textContent = `Viento: ${current.wind_kph} km/h`;

    const hourlyList = document.getElementById('weather-hourly');

    forecast.forecastday[0].hour.forEach((hour) => {
        const item = document.createElement('li');
        item.classList.add('hourly-item');

        const time = document.createElement('span');
        time.classList.add('hourly-time');
        time.textContent = hour.time.split(' ')[1];

        const iconHour = document.createElement('img');
        iconHour.classList.add('hourly-icon');
        iconHour.src = `https:${hour.condition.icon}`;
        iconHour.alt = hour.condition.text;

        const tempHour = document.createElement('span');
        tempHour.classList.add('hourly-temp');
        tempHour.textContent = `${hour.temp_c.toFixed(1)}°`;

        item.append(time, iconHour, tempHour);
        hourlyList.appendChild(item);
    });
}

function buildWidget(container) {
  container.replaceChildren();

  const current = document.createElement('div');
  current.classList.add('weather-current');

  const icon = document.createElement('img');
  icon.id = 'weather-icon';
  icon.classList.add('weather-icon');

  const temp = document.createElement('p');
  temp.id = 'weather-temp';
  temp.classList.add('weather-temp');

  current.append(icon, temp);

  const info = document.createElement('div');
  info.classList.add('weather-info');

  const city = document.createElement('h2');
  city.id = 'weather-city';
  city.classList.add('weather-city');
  city.textContent = 'Cargando…';

  const condition = document.createElement('p');
  condition.id = 'weather-condition';
  condition.classList.add('weather-condition');

  info.append(city, condition);

  const details = document.createElement('ul');
  details.classList.add('weather-details');

  const precip = document.createElement('li');
  precip.id = 'weather-precip';

  const humidity = document.createElement('li');
  humidity.id = 'weather-humidity';

  const wind = document.createElement('li');
  wind.id = 'weather-wind';

  details.append(precip, humidity, wind);

    const hourly = document.createElement('ul');
  hourly.id = 'weather-hourly';
  hourly.classList.add('weather-hourly');

   const status = document.createElement('p');
  status.id = 'weather-status';
  status.classList.add('weather-status');

  container.append(current, info, details, hourly, status);
}

export async function initWeather() {
  const container = document.getElementById('weatherWidget');
  if (!container) return;

  buildWidget(container);

  try {
    const place = await getLocation();
    const data = await getWeather(place.query);
    createWeather(data, place.name);
  } catch (error) {
    console.error(error);

    try {
      const fallbackData = await getWeather(FALLBACK_CITY.query);
      createWeather(fallbackData, FALLBACK_CITY.name);
    } catch (fallbackError) {
      console.error(fallbackError);
      document.getElementById('weather-city').textContent = 'Tiempo no disponible';
      document.getElementById('weather-status').textContent = fallbackError.message;
    }
  }
}

