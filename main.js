const regions = {
    seoul: { name: '서울', lat: 37.5665, lon: 126.9780 },
    busan: { name: '부산', lat: 35.1796, lon: 129.0756 },
    gyeonggi: { name: '경기', lat: 37.4138, lon: 127.5183 },
    daegu: { name: '대구', lat: 35.8714, lon: 128.6014 }
};

let currentRegion = 'seoul';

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
const locationNameElement = document.getElementById('location-name');
const regionSelectElement = document.getElementById('region-select');

async function fetchWeather() {
    const region = regions[currentRegion];
    const API_URL = `https://api.open-meteo.com/v1/forecast?latitude=${region.lat}&longitude=${region.lon}&current=temperature_2m,weather_code&timezone=Asia%2FSeoul`;

    weatherInfoElement.innerHTML = '<div class="loader">로딩 중...</div>';
    locationNameElement.textContent = region.name;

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

regionSelectElement.addEventListener('change', (e) => {
    currentRegion = e.target.value;
    fetchWeather();
});

// Initial fetch
document.addEventListener('DOMContentLoaded', fetchWeather);
