const apiKey = "6e8f01cb48cf781a047c6b9592948d23";
const city = "Kyiv";

function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
}
function displayWeather(data) {
    setText("cityName", data.name);
    setText("dateText", new Date().toLocaleDateString("uk-UA", {
        weekday: "long",
        day: "numeric",
        month: "long"
    }).toUpperCase());
    setText("conditionText", data.weather[0].description);
    setText("temperature", `${Math.round(data.main.temp)}°`);
    setText("feelsLike", `Відчувається як ${Math.round(data.main.feels_like)}°`);
    setText("highLow", `Макс. ${Math.round(data.main.temp_max)}° · Мін. ${Math.round(data.main.temp_min)}°`);
    setText("wind", `${Math.round((data.wind?.speed || 0) * 3.6)} км/год`);
    setText("humidity", `${data.main.humidity}%`);
    setText("pressure", `${data.main.pressure} гПа`);
    setText("clouds", `${data.clouds?.all || 0}%`);
}
async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=uk`
        );
        if (response.status === 404) {
            setText("searchMessage", "Такого міста не існує.");
            return;
        }
        if (!response.ok){
            throw new Error();
        }

        const data = await response.json();
        displayWeather(data);
        localStorage.setItem("weatherCity", data.name);
        setText("searchMessage", "");
    } catch {
        setText("searchMessage", "Не вдалося завантажити погоду. Перевірте з’єднання.");
    }
}

const searchForm = document.getElementById("searchForm");
searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = document.getElementById("cityInput").value.trim();
    if (!city){
        return;
    }
    setText("searchMessage", "");
    getWeather(city);
});

searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = document.getElementById("cityInput").value.trim();
    if (!city) {
        setText("searchMessage", "Введіть назву міста");
        return
    }
    const searchButton = document.getElementById("searchButton");
    searchButton.disabled = true;
    setTimeout(() => searchButton.disabled = false, 2000);
    setText("searchMessage", "");
    getWeather(city)
})

const savedCity = localStorage.getItem("weatherCity");
getWeather(savedCity || city);

