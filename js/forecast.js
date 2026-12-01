const apiKey = "6e8f01cb48cf781a047c6b9592948d23";
const city = "Kyiv";

function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
}
function displayForecast(data) {
    setText("forecastCity", data.city.name);

    const days = data.list
        .filter(item => item.dt_txt.includes("12:00:00"))
        .slice(0, 5);

    document.getElementById("daysGrid").innerHTML = days.map(item => `
        <div class="day-card">
            <p class="day-date">${new Date(item.dt * 1000).toLocaleDateString("uk-UA", {
                weekday: "long",
                day: "numeric",
                month: "long"
            })}</p>
            <img class="day-weather-icon" src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" alt="">
            <p class="day-temp">${Math.round(item.main.temp)}°</p>
            <p class="day-desc">${item.weather[0].description}</p>
        </div>
    `).join("");
}
async function getForecast(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=uk`
        );
        if (response.status === 404) {
            setText("searchMessage", "Такого міста не існує.");
            return;
        }
        if (!response.ok) {
            throw new Error();
        }
        const data = await response.json();
        displayForecast(data)
        localStorage.setItem("weatherCity", data.city.name);
        setText("searchMessage", "");
    } catch {
        setText("searchMessage", "Не вдалося завантажити прогноз. Перевірте з’єднання.");
    }
}
searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = document.getElementById("cityInput").value.trim();
    if (!city) {
        setText("searchMessage", "Введіть назву міста");
        return;
    }
    setText("searchMessage", "");
    getForecast(city);
});

getForecast(localStorage.getItem("weatherCity") || city);