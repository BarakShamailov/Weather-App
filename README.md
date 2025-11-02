# Weather and GIF Display App

This project is a simple web application that allows users to search for the weather of any city and displays a relevant GIF based on the current weather conditions. The app fetches data from the [Visual Crossing Weather API](https://www.visualcrossing.com/) and GIFs from the [Giphy API](https://developers.giphy.com/). It also includes a loading indicator while fetching data.

---

## Features

- **Search for any city:** Enter a city name and get current weather information.
- **Weather data display:** Shows city name, conditions, description, time, temperature in °F and °C.
- **Dynamic GIF display:** Shows a relevant GIF based on the weather description.
- **Loading indicator:** Displays a “Loading...” message while fetching data.
- **Form validation:** Prevents submission when the input field is empty.
- **Responsive and dynamic UI:** Weather information and GIF update without reloading the page.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- [Visual Crossing Weather API](https://www.visualcrossing.com/)
- [Giphy API](https://developers.giphy.com/)

---

## Getting Started

### Prerequisites

- Modern web browser
- Internet connection
- API keys for Visual Crossing Weather API and Giphy API

### Setup Instructions

1. Clone or download this repository.
2. Open `index.html` in a web browser.
3. Replace the API keys in the JavaScript file:
   ```js
   const apiKeyWeather = "YOUR_VISUAL_CROSSING_API_KEY";
   const apiKeyGiphy = "YOUR_GIPHY_API_KEY";
