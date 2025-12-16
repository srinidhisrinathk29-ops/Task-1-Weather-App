function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "d11fcf664bbf7be59308f6f239ffa0f6";

    const url = "https://api.openweathermap.org/data/2.5/weather?q="
        + city + "&appid=" + apiKey + "&units=metric";

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                document.getElementById("result").innerHTML = data.message;
                return;
            }

            document.getElementById("result").innerHTML =
                "<h3>" + data.name + "</h3>" +
                "<p>Temperature: " + data.main.temp + " °C</p>" +
                "<p>Weather: " + data.weather[0].description + "</p>" +
                "<p>Humidity: " + data.main.humidity + "%</p>";
        });
}
