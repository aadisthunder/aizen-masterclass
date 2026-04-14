const weatherForm = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city-input");
const statusText = document.querySelector("#status-text");
const weatherCard = document.querySelector("#weather-card");
const weatherCity = document.querySelector("#weather-city");
const weatherTemp = document.querySelector("#weather-temp");
const weatherWind = document.querySelector("#weather-wind");
const weatherTime = document.querySelector("#weather-time");

async function showWeather(city) {
  statusText.textContent = "Consulting the forecast...";
  weatherCard.hidden = true; // Hide stale content while a new request is loading.

  try {
    const location = await fetchCoordinates(city);
    if (!location) throw new Error("City not found"); // throw moves control to the catch block.

    const weather = await fetchWeather(location.latitude, location.longitude);
    const current = weather.current;

    weatherCity.textContent = `${location.name}, ${location.country}`;
    weatherTemp.textContent = `${current.temperature_2m}°C`;
    weatherWind.textContent = `Wind speed: ${current.wind_speed_10m} km/h`;
    weatherTime.textContent = `Updated at: ${current.time}`;
    weatherCard.hidden = false;
    statusText.textContent = "Weather loaded successfully.";
  } catch (error) { // catch is where user-friendly error states are handled.
    statusText.textContent =
      "Could not load weather data. Even a perfect plan needs error handling.";
  }
}

weatherForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;
  showWeather(city);
});

showWeather(cityInput.value);
