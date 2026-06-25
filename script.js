const apiKey = "0fc80f49e1d227a9593f3d6c9a4ce56e";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=";

const searchForm = document.querySelector(".search");
const searchBox = document.querySelector(".search input");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  try {
    const response = await fetch(
      apiUrl + encodeURIComponent(city) + `&units=metric&appid=${apiKey}`
    );

    const data = await response.json();

    if (response.status === 404) {
      document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
      return;
    }

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    const weatherType = data.weather[0].main;

    if (weatherType === "Clouds") {
      weatherIcon.src = "images/clouds.png";
    } else if (weatherType === "Clear") {
      weatherIcon.src = "images/clear.png";
    } else if (weatherType === "Rain") {
      weatherIcon.src = "images/rain.png";
    } else if (weatherType === "Drizzle") {
      weatherIcon.src = "images/drizzle.png";
    } else if (weatherType === "Mist") {
      weatherIcon.src = "images/mist.png";
    } else {
      weatherIcon.src = "images/clouds.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  } catch (error) {
    console.log(error);
    alert("Network error");
  }
}

searchForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const city = searchBox.value.trim();

  if (city === "") {
    alert("Enter city name");
    return;
  }

  checkWeather(city);
});