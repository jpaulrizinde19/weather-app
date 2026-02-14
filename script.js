const city = document.querySelector('.city');
const searchCityBtn = document.getElementById('searchCityBtn');
const container = document.querySelector('.container');
const cityName = document.getElementById('city-name');
const loadingMsg = document.querySelector('.loading-msg');

const userCity = navigator.geolocation.getCurrentPosition(success, error);
const errorMsg = document.getElementById('err-msg');
loadingMsg.textContent = 'Loading...';

const defaultCity = 'New York';
const defaultApiKey = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${defaultCity}?unitGroup=us&key=T5REZ47YGQ9NF5AH6DQ44RZDH&contentType=json`;

function success(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
    console.log(position);

    const apiKey = '909c0e61a9894f54addc5e855859ecb4';
    fetch(`https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=${apiKey}`)
    .then(res => res.json())
    .then(data => {
        const components = data.results[0].components;
        const city = components.city || components.town || components.village;
        const apiUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=T5REZ47YGQ9NF5AH6DQ44RZDH&contentType=json`;
        fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            loadingMsg.textContent = '';
            displayWeather(data);
            displayNextDays(data);
        });
    })
    .catch(err => {
        console.log(`Error fetching city name, ${err}`);
        errorMsg.textContent = 'Error fetching city name';
        loadingMsg.textContent = '';
        fetch(defaultApiKey)
        .then(res => res.json())
        .then(data => {
            displayWeather(data);
            displayNextDays(data);
        })
        .catch(err => console.log(err));
    });
}

function error() {
    errorMsg.textContent = `User denied location or an error occured`;
    setTimeout(() => {
        errorMsg.textContent = '';
    }, 3000);
    loadingMsg.textContent = '';
    fetch(defaultApiKey)
        .then(res => res.json())
        .then(data => {
            displayWeather(data);
            displayNextDays(data);
        });
}

const iconMapping = {
    "clear-day": "./images/icons/clear-day.png",
    "clear-night": "./images/icons/clear-night.png",
    "cloudy": "./images/icons/cloudy.png",
    "fog": "./images/icons/fog.png",
    "hail": "./images/icons/hail.png",
    "partly-cloudy-day": "./images/icons/partly-cloudy-day.png",
    "partly-cloudy-night": "./images/icons/partly-cloudy-night.png",
    "rain-snow-showers-day": "./images/icons/rain-snow-showers-day.png",
    "rain-snow-showers-night": "./images/icons/rain-snow-showers-night.png",
    "rain-snow": "./images/icons/rain-snow.png",
    "rain": "./images/icons/rain.png",
    "showers-day": "./images/icons/showers-day.png",
    "showers-night": "./images/icons/showers-night.png",
    "sleet": "./images/icons/sleet.png",
    "snow-showers-day": "./images/icons/snow-showers-day.png",
    "snow-showers-night": "./images/icons/snow-showers-night.png",
    "snow": "./images/icons/snow.png",
    "thunder-rain": "./images/icons/thunder-rain.png",
    "thunder-showers-day": "./images/icons/thunder-showers-day.png",
    "thunder-showers-night": "./images/icons/thunder-showers-night.png",
    "thunder": "./images/icons/thunder.png",
    "wind": "./images/icons/wind.png",
}

const backgroundMapping = {
    "clear-day": "./images/backgrounds/clear-day.jpg",
    "clear-night": "./images/backgrounds/clear-night.jpg",
    "cloudy": "./images/backgrounds/cloudy.jpg",
    "fog": "./images/backgrounds/fog.jpg",
    "hail": "./images/backgrounds/hail.jpg",
    "partly-cloudy-day": "./images/backgrounds/partly-cloudy-day.jpg",
    "partly-cloudy-night": "./images/backgrounds/partly-cloudy-night.jpg",
    "rain-snow-showers-day": "./images/backgrounds/rain-snow-showers-day.jpg",
    "rain-snow-showers-night": "./images/backgrounds/rain-snow-showers-night.jpg",
    "rain-snow": "./images/bakgrounds/rain-snow.jpg",
    "rain": "./images/backgrounds/rain.jpg",
    "showers-day": "./images/backgrounds/showers-day.jpg",
    "showers-night": "./images/backgrounds/showers-night.jpg",
    "sleet": "./images/backgrounds/sleet.jpg",
    "snow-showers-day": "./images/backgrounds/snow-showers-day.jpg",
    "snow-showers-night": "./images/backgrounds/snow-showers-night.jpg",
    "snow": "./images/backgrounds/snow.jpg",
    "thunder-rain": "./images/backgrounds/thunder-rain.jpg",
    "thunder-showers-day": "./images/backgrounds/thunder-showers-day.jpg",
    "thunder-showers-night": "./images/backgrounds/thunder-showers-night.jpg",
    "thunder": "./images/backgrounds/thunder.jpg",
    "wind": "./images/backgrounds/wind.jpg",
}

const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const icon = document.createElement('img');
const feelsLike = document.getElementById('feels-like');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const description = document.getElementById('description');
const iconContainer = document.querySelector('.icon-container');

function displayWeather(data) {
    cityName.textContent = `${data.resolvedAddress}`;
    temperature.textContent = `${data.currentConditions.temp}°`;
    condition.textContent = `${data.currentConditions.conditions}`;
    const iconKeyWord = data.currentConditions.icon;
    icon.src = iconMapping[iconKeyWord];
    icon.alt = iconKeyWord;
    feelsLike.textContent = `Feels Like ${data.currentConditions.feelslike}`;
    humidity.textContent = `Humidity ${data.currentConditions.humidity}`;
    wind.textContent = `Wind ${data.currentConditions.windspeed}`;
    description.textContent = `${data.description}`;
    iconContainer.appendChild(icon);
    const backgroundImage = backgroundMapping[iconKeyWord];
    container.style.backgroundImage = `url('${backgroundImage}')`;
}

searchCityBtn.addEventListener('click', () => {
    const apiUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city.value}?unitGroup=us&key=T5REZ47YGQ9NF5AH6DQ44RZDH&contentType=json`;
    fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        displayWeather(data);
        displayNextDays(data);
    })
    .catch(err => {
        errorMsg.textContent = 'City not found';
        console.log(err);
        setTimeout(() => {
            errorMsg.textContent = '';
        }, 2000);
    });
});


function createForecastCard(dayData) {
    const card = document.createElement('div');
    card.className = 'forecast-card';
    const date = new Date(dayData.datetime);
    const dayName = date.toLocaleDateString(undefined, { weekday: "short" });
    const dayEl = document.createElement('p');
    dayEl.textContent = dayName;
    card.appendChild(dayEl);

    const iconEl = document.createElement('img');
    iconEl.src = iconMapping[dayData.icon];
    icon.alt = dayData.conditions;
    card.appendChild(iconEl);

    const tempEl = document.createElement('p');
    tempEl.textContent = `H: ${dayData.tempmax}° L:${dayData.tempmin}°`;
    card.appendChild(tempEl);

    const condEl = document.createElement('p');
    condEl.textContent = dayData.conditions;
    card.appendChild(condEl);

    return card;
}

function displayNextDays(data) {
    const forecastContainer = document.getElementById('next-days');
    forecastContainer.innerHTML = '';
    const nextDays = data.days.slice(1, 8);
    nextDays.forEach(day => {
        const card = createForecastCard(day);
        card.className = 'forecast-card';
        forecastContainer.appendChild(card);
    });  
}

const degreeBtn = document.querySelector('.degree-btn');
const unitDisplay = document.querySelector('.unit-display');

function toCelcius() {
    return ((parseFloat(temperature.textContent) - 32) * (5/9)).toFixed(1) + '°';
}

function toFahrenheit() {
    return ((parseFloat(temperature.textContent) * (9/5)) + 32).toFixed(1) + '°';
}

degreeBtn.addEventListener('click', (event) => {
    if (event.target.textContent === 'C') {
        temperature.textContent = toCelcius();
        event.target.textContent = 'F';
        unitDisplay.textContent = 'C';
    } else if (event.target.textContent === 'F') {
        temperature.textContent = toFahrenheit();
        event.target.textContent = 'C';
        unitDisplay.textContent = 'F';;
    }
});
