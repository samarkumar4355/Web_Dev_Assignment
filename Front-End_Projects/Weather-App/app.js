const API_KEY = "cc78f577884fde13d63d61e54989e331";

const city = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");


searchBtn.addEventListener("click", function () {

    let cityValue = city.value;

    console.log(cityValue);


   const url = fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${API_KEY}&units=metric`);

    url.then((data)=>{
        return data.json();
    }).then(function(data) {

            cityName.innerText = data.name;

            temperature.innerText = "Temperature : " + data.main.temp + " °C";

            description.innerText = "Weather : " + data.weather[0].description;

            humidity.innerText = "Humidity : " + data.main.humidity + "%";

        });

        

});