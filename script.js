const API_KEY = "4d5e1a1234567fabcde890123456789a

// Fetch weather by city name
async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      document.getElementById("weatherInfo").innerHTML = `<p>❌ City not found.</p>`;
      return;
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    console.error("Error fetching weather data:", error);
    document.getElementById("weatherInfo").innerHTML = `<p>⚠️ Failed to fetch weather.</p>`;
  }
}

// Fetch weather using user's coordinates
async function fetchWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    console.error("Error fetching location-based weather:", error);
    document.getElementById("weatherInfo").innerHTML = `<p>⚠️ Failed to fetch location weather.</p>`;
  }
}

// Display weather data in HTML
function displayWeather(data) {
  const weatherInfo = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <div class="icon">
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon"/>
    </div>
    <p><strong>${data.weather[0].main}</strong> - ${data.weather[0].description}</p>
    <p>🌡 Temp: ${data.main.temp}°C</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>💨 Wind: ${data.wind.speed} m/s</p>
  `;
  document.getElementById("weatherInfo").innerHTML = weatherInfo;
}

// Triggered when user searches a city
function getWeather() {
  const city = document.getElementById("locationInput").value.trim();
  if (city !== "") {
    fetchWeather(city);
  } else {
    alert("Please enter a city name.");
  }
}

// Triggered when user uses location
function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => {
        alert("⚠️ Location access denied.");
      }
    );
  } else {
    alert("Geolocation not supported in this browser.");
  }
}


