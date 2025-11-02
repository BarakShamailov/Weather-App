const button = document.getElementById("search-button");
const input = document.getElementById("city-input");
const apiKey = "VQDJ835YSD99RZBSC76ZCV8K3";
let weatherData = "";
const form = document.getElementById("details-form");
const weatherContainer = document.getElementById("weather-info");
const errorSpan = input.nextElementSibling; // the <span class="error">

async function fetchWeather() {
    weatherContainer.innerHTML = ''; // clear old content
    const loadingText = document.createElement('div');
    loadingText.classList.add('loading');
    loadingText.textContent = 'Loading...';
    weatherContainer.appendChild(loadingText);
  
    try {
      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?key=${apiKey}`
      );
      const data = await response.json();
      weatherData = processWeatherData(data);
  
      weatherContainer.innerHTML = '';
  
      displayWeatherTable(weatherData);
      displayGif(weatherData.description);
    } catch (err) {
      weatherContainer.innerHTML = 'Error fetching weather 😕';
      console.error("Error fetching Weather:", err);
    }
  }
  
function processWeatherData(data) {
  return {
    city: data.resolvedAddress,
    conditions: data.days[0].conditions,
    description: data.days[0].description,
    time: data.days[0].datetime,
    tempF: Math.round(data.days[0].temp),
    tempC: Math.round((data.days[0].temp - 32) * (5 / 9)),
  };
}

// Fetch a new weather when the button is clicked

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Clear old error
  errorSpan.textContent = "";
  errorSpan.classList.remove("active");
  input.setCustomValidity("");

  let isValid = true;

  if (!input.value.trim()) {
    input.setCustomValidity("Required field");
    errorSpan.textContent = "This field is required.";
    errorSpan.classList.add("active");
    isValid = false;
  }

  if (!isValid) return; // stop submission if invalid
  fetchWeather();

  form.reset(); // clear the form if valid
});

function displayWeatherTable(weatherData) {
  const tableHTML = `
      <table border="1" cellspacing="0" cellpadding="8">
        <tr><th>City</th><td>${
          weatherData.city.charAt(0).toUpperCase() + weatherData.city.slice(1)
        }</td></tr>
        <tr><th>Conditions</th><td>${weatherData.conditions}</td></tr>
        <tr><th>Description</th><td>${weatherData.description}</td></tr>
        <tr><th>Time</th><td>${weatherData.time}</td></tr>
        <tr><th>Temp (°F)</th><td>${weatherData.tempF}</td></tr>
        <tr><th>Temp (°C)</th><td>${weatherData.tempC.toFixed(1)}</td></tr>
      </table>
    `;

  weatherContainer.innerHTML = tableHTML;
}

function displayGif(weatherDescription) {
  const gifDiv = document.querySelector(".gif");
  let img = gifDiv.querySelector("img");
  if (!img) {
    img = document.createElement("img");
    gifDiv.appendChild(img);
  }
  const apiKey = "zNjv6Q2OINVbWHHzKpMpmWYfgR3NJbkH";
  async function fetchGif() {
    try {
      const response = await fetch(
        `https://api.giphy.com/v1/gifs/translate?api_key=${apiKey}&s=${weatherDescription + " weather"}`,
      );
      const data = await response.json();
      img.src = data.data.images.original.url;
    } catch (err) {
      console.error("Error fetching GIF:", err);
    }
  }
  fetchGif();
}
