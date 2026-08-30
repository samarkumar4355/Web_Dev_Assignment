const API_KEY = "cc78f577884fde13d63d61e54989e331";


 // function for creation of dynamic card
   function createCard(text,type){
    const card = document.createElement("div");
    card.classList.add("card", type);
    card.innerText = text;
    return card;
  }




  function updateNeedle(aqi){

    let angle = -90 + (aqi) * 45;

    
    const gauge = document.getElementsByClassName("gauge")[0];
    gauge.style.display = "block";

    const needle = document.getElementById("needle");
    needle.style.display = "block";
    needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
}

function showWeather(){

    
    const weather = document.querySelector("#weather");
    const cityName = document.querySelector("#cityName");
    const temperature = document.querySelector("#temperature");
    const description = document.querySelector("#description");
    const humidity = document.querySelector("#humidity");
    const wind = document.querySelector("#wind");
   

    const cityInput = document.querySelector('#cityInput'); // input selected
    const city = cityInput.value


    const error = document.querySelector('#error');

    // if city name is empty
    if(city ===""){
      error.innerHTML = "City name is empty";
        return; 
    }else{
         error.innerHTML ="";
    }


   // closing other cards when one runs
  
    const container = document.querySelector(".newcontainer");

    container.style.display = "none";

    const time_container  = document.querySelector("#time-container");

    time_container.style.display = "none";


    
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    fetch(url)
      .then(function(response) {
    return response.json();
    })
    .then(function(data) {
   
    

  

    //writing the values
    const container = document.querySelector("#weatherCards");
    

    container.appendChild(createCard(`City: ${city}`, "city"));
    container.appendChild(createCard(`Temperature: ${data.main.temp}°C`, "temp"));
    container.appendChild(createCard(`Condition: ${data.weather[0].description}`, "condition"));
    container.appendChild(createCard(`Humidity: ${data.main.humidity}%`, "humidity"));
    container.appendChild(createCard(`Wind: ${data.wind.speed} km/h`, "wind"));


     cityInput.value = "";
});




city="";

}











// AQI operation 


const APII_key = "283a7d581bc1370baab7a90dfb3bb5e2";

function showAQI(){

const cityName = document.querySelector("#cityName");
const aqiElement = document.querySelector("#aqi");
const pm10Element = document.querySelector("#pm10");
const pm25Element = document.querySelector("#pm25");
const rankElement = document.querySelector("#rank");
const majorElement = document.querySelector("#major");

const cityInputt = document.querySelector('#cityInputt');
const city = cityInputt.value;

const errorr = document.querySelector('#errorr');

if(city === ""){
    errorr.innerHTML = "City name is empty";
    return;
}else{
    errorr.innerHTML ="";
}



  // closing other cards when one runs
  const container = document.querySelector(".container");

  container.style.display = "none";

  const time_container  = document.querySelector("#time-container");

  time_container.style.display = "none";


//  STEP 1: Weather API 
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APII_key}`)
.then(function(response){
    return response.json();
})
.then(function(data){

    const lat = data.coord.lat;
    const lon = data.coord.lon;

    //  STEP 2: AQI API call
    return fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${APII_key}`);
})
.then(function(response){
    return response.json();
})
.then(function(Data){

    const info = Data.list[0];
    const container = document.querySelector("#aqiCards");

    container.innerHTML = "";

    
    let major = [];
    for(let key in info.components){
        if(info.components[key] > 50){
            major.push(key.toUpperCase());
        }
    }

   
    container.appendChild(createCard(`City: ${city}`,"city"));
    container.appendChild(createCard(`AQI: ${info.main.aqi}`, "AQI"));
    container.appendChild(createCard(`PM10: ${info.components.pm10}`,"PM10"));
    container.appendChild(createCard(`PM2.5: ${info.components.pm2_5}`,"PM25"));
    container.appendChild(createCard(`Rank: ${info.main.aqi}`,"Rank"));
    container.appendChild(createCard(`Major: ${major.join(", ")}`,"Major"));

    //  NOW needle  work
    updateNeedle(info.main.aqi);

    cityInputt.value = "";
});
}









// time clock manupulation 


let arr = ["JAN","FEB","MARCH","APRIL","MAY","JUNE","JULY","AUG","SEP","OCT","NOV","DEC"]

setInterval(() => {
  let now = new Date();
//   let ttime = document.querySelector('#ttime');
  let datecontainer = document.querySelector('#datecontainer');
//   let month = document.querySelector('#month');

  ttime.innerText = `ISTD Time :${ now.toLocaleTimeString()}`;
  let date = now.getDate();
  let month = arr[now.getMonth()];
  let year = now.getFullYear();

  datecontainer.innerText = `Today : ${date} / ${month} /${year}`;



}, 1000);












// back button 

function back(){

  // closed cards redisplayed
  
    const container = document.querySelector(".newcontainer");

    container.style.display = "block";

    const time_container  = document.querySelector("#time-container");

    time_container.style.display = "block";

   



    // closed cards redisplayed
  const containerr = document.querySelector(".container");

   containerr.style.display = "block";

  const time_containerr  = document.querySelector("#time-container");

   time_container.style.display = "block";


 
  document.querySelector("#weatherCards").innerHTML = "";
  document.querySelector("#aqiCards").innerHTML = "";

document.getElementById("needle").style.display = "none";

document.getElementsByClassName("gauge")[0].style.display = "none";





   





  

}