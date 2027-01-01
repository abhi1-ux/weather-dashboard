const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const button = document.getElementById("search-button");
const statusText = document.getElementById("status");
const result = document.getElementById("result");

// Open-Meteo describes the weather with WMO code numbers.
const WEATHER_CODES = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Freezing fog",
  51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle",
  56: "Light freezing drizzle", 57: "Freezing drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain",
  66: "Light freezing rain", 67: "Freezing rain",
  71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains",
  80: "Light rain showers", 81: "Rain showers", 82: "Violent rain showers",
  85: "Light snow showers", 86: "Heavy snow showers",
  95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with heavy hail",
};

async function fetchJson(url, params) {
  const query = new URLSearchParams(params);
  // Give up after 10 seconds instead of loading forever.
  const response = await fetch(`${url}?${query}`, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

// Return the best matching place, or null if the city is unknown.
async function findCity(name) {
  const data = await fetchJson(GEOCODING_URL, { name: name, count: 1 });
  return data.results ? data.results[0] : null;
}

async function getWeather(place) {
  const data = await fetchJson(FORECAST_URL, {
    latitude: place.latitude,
    longitude: place.longitude,
    current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
  });
  return data.current;
}

function showWeather(place, weather) {
  const parts = [place.name, place.admin1, place.country];
  // Remove missing or repeated names.
  document.getElementById("place").textContent =
    [...new Set(parts.filter(Boolean))].join(", ");
  document.getElementById("temperature").textContent =
    `${Math.round(weather.temperature_2m)}°C`;
  document.getElementById("condition").textContent =
    WEATHER_CODES[weather.weather_code] || "Unknown conditions";
  document.getElementById("humidity").textContent =
    `${weather.relative_humidity_2m}%`;
  document.getElementById("wind").textContent =
    `${weather.wind_speed_10m} km/h`;
  result.hidden = false;
}

async function search(city) {
  button.disabled = true;
  result.hidden = true;
  statusText.textContent = "Loading...";

  try {
    const place = await findCity(city);
    if (!place) {
      statusText.textContent = `No city found for "${city}". Check the spelling.`;
      return;
    }
    const weather = await getWeather(place);
    showWeather(place, weather);
    statusText.textContent = "";
  } catch (error) {
    console.error(error);
    statusText.textContent = "Could not get the weather. Check your connection and try again.";
  } finally {
    button.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = input.value.trim();
  if (city.length < 2) {
    result.hidden = true;
    statusText.textContent = "Enter at least 2 characters.";
    return;
  }
  search(city);
});
