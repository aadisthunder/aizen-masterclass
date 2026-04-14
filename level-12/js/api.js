async function fetchCoordinates(city) {
  const response = await fetch( // await pauses inside this async function until the request finishes.
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );
  const data = await response.json();
  return data.results?.[0] ?? null; // Optional chaining avoids crashes if results is missing.
}

async function fetchWeather(latitude, longitude) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`
  );
  return response.json();
}
