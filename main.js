const SEOUL_LATITUDE = 37.5665;
const SEOUL_LONGITUDE = 126.9780;
const API_URL = `https://api.open-meteo.com/v1/forecast?latitude=${SEOUL_LATITUDE}&longitude=${SEOUL_LONGITUDE}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&timezone=Asia%2FSeoul`;

// Weather code to Korean description mapping
const weatherCodes = {
    0: '맑음',
    1: '대체로 맑음',
    2: '구름 조금',
    3: '흐림',
    45: '안개',
    48: '침착된 안개',
    51: '가벼운 이슬비',
    53: '이슬비',
    55: '강한 이슬비',
    61: '가벼운 비',
    63: '보통 비',
    65: '강한 비',
    71: '가벼운 눈',
    73: '보통 눈',
    75: '강한 눈',
    77: '싸락눈',
    80: '가벼운 소나기',
    81: '보통 소나기',
    82: '강한 소나기',
    85: '가벼운 소낙눈',
    86: '강한 소낙눈',
    95: '뇌우',
    96: '뇌우와 가벼운 우박',
    99: '뇌우와 강한 우박'
};

const weatherInfoElement = document.getElementById('weather-info');
const errorMessageElement = document.getElementById('error-message');

async function fetchWeather() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('API request failed');
        }
        const data = await response.json();
        updateUI(data.current);
    } catch (error) {
        console.error('Error fetching weather:', error);
        showError();
    }
}

function updateUI(currentWeather) {
    const temperature = Math.round(currentWeather.temperature_2m);
    const code = currentWeather.weather_code;
    const description = weatherCodes[code] || '정보 없음';

    weatherInfoElement.innerHTML = `
        <div class="temp">${temperature}</div>
        <div class="unit">°C</div>
        <div class="description">${description}</div>
    `;
    errorMessageElement.classList.add('hidden');
}

function showError() {
    weatherInfoElement.innerHTML = '';
    errorMessageElement.classList.remove('hidden');
}

// Initial fetch
document.addEventListener('DOMContentLoaded', fetchWeather);
