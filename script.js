const btn = document.querySelector(".weatherBtn");
const cityInput = document.querySelector(".cityInput");

const weatherBox = document.querySelector(".weatherBox");
const cityEl = document.querySelector(".city");
const tempEl = document.querySelector(".temp");
const windEl = document.querySelector(".wind");
const feelEl = document.querySelector(".feel");
const errorEl = document.querySelector(".error");

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    errorEl.textContent = "Please enter a city name";
    return;
  }

  try {
    errorEl.textContent = "";

    // 1️⃣ Geocoding
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      errorEl.textContent = "City not found ❌";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2️⃣ Weather data
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

    const temp = weatherData.current_weather.temperature;
    const wind = weatherData.current_weather.windspeed;

    cityEl.textContent = `${name}, ${country}`;
    tempEl.textContent = `${temp}°C`;
    windEl.textContent = `${wind} km/h`;
    feelEl.textContent = `${temp}°C`;

    weatherBox.style.display = "block";

  } catch (err) {
    errorEl.textContent = "Error fetching weather data";
  }
}

btn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") getWeather();
});
