const searchInput = document.querySelector(".searchBar");
const cityName = searchInput.value;

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchInput.value);
        searchInput.value = ""; 
    }
});

async function checkWeather(cityName) {    
    try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`;
        const response = await fetch(url);
        const geoData = await response.json();

        if (!geoData.results) {
            alert("City not found!");
            return;
        }
        const { latitude, longitude } = geoData.results[0];
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();
        
        updateUI(cityName, weatherData.current); 

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

function updateUI(cityName, current) {
    document.querySelector(".location").innerText = cityName;
    
    document.querySelector(".temperature").innerText = Math.round(current.temperature_2m) + "°";
    
    document.querySelector(".valueHumidity").innerText = current.relative_humidity_2m + "%";
    
    document.querySelector(".valueWind").innerText = current.wind_speed_10m + " km/h";

    document.querySelector(".weatherIcon").innerText = getWeatherIcon(current.weather_code);

    document.querySelector(".condition").innerText = getWeatherCondition(current.weather_code);
}

function getWeatherIcon(code) {
    if (code === 0) return "☀️";
    if (code >= 1 && code <= 3) return "☁️";
    if (code >= 45 && code <= 48) return "🌫️";
    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if (code >= 85 && code <= 86) return "🌨️";
    if (code >= 95) return "⛈️";
}

function getWeatherCondition(code) {
    if (code === 0) return "Clear Sky";
    if (code = 1) return "Mainly Clear";
    if (code = 2) return "Partly Cloudy";
    if (code = 3) return "Overcast";
    if (code >= 45 && code <= 48) return "Foggy";
    if (code >= 51 && code <= 67) return "Drizzle";
    if (code >= 71 && code <= 77) return "Rain";
    if (code >= 80 && code <= 82) return "Snow Fall";
    if (code >= 85 && code <= 86) return "Rain Showers";
    if (code >= 95) return "Thunderstorm";
}