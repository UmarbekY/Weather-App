const myTextBox = document.querySelector("#myTextBox");
const searchBtn = document.getElementById("searchBtn");

const cityEl = document.getElementById("cityName");
const tempEl = document.getElementById("temperature");
const descEl = document.getElementById("description");
const iconEl = document.getElementById("weatherIcon");
const body = document.body;
const loadingEl = document.getElementById("loading");
const erorEl = document.getElementById("error");
const modeToggle = document.getElementById("modeToggle");

/*function found(){
    const cityName = myTextBox.value;
    console.log(cityName)
}
*/

/*const fakeData = {
    name: "Tashkent",
    main: {temp:27},
    weather: [
        {description: "clear sky"}
    ]
};*/

//renderWeather(fakeData);


function renderWeather(data){
    console.log("TEMP:", data.main.temp);

    cityEl.innerText = data.name;

    if(!data.main || !data.weather) return;
    tempEl.innerText = Math.round(data.main.temp) + " ℃";
    descEl.innerText = data.weather[0].description;

    const iconCode = data.weather[0].icon;
    iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    body.classList.remove("clear","clouds","rain","snow");
    const weatherMain = data.weather[0].main.toLowerCase();
    body.classList.add(weatherMain);

}


const API_KEY = "3d9dd00f262794f5d3414b9df9e7058f";


searchBtn.addEventListener("click", function() {
    
    const cityName = myTextBox.value;





    if(!cityName){
        alert("Please, enter the city name");
        return;
    }

    loadingEl.style.display = "block";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`;





    fetch(url)


    .then(response => {
        console.log("STATUS:", response.status);

        if(!response.ok) {

            throw new Error("City not FOUND ❌")
        }

        return response.json();
  })


    .then(data =>{
        iconEl.style.display = "block";
        loadingEl.style.display = "none";
        erorEl.style.display = "none";
        renderWeather(data);
        
        if(data.cod === 429){
            alert("Please wait, You have reached API limit!");
            return; // renderWeather chaqirilmaydi
        }
    })


    .catch(error => {
        iconEl.style.display = "none";
        loadingEl.style.display = "none";
        cityEl.style.display = "none";
        tempEl.style.display = "none";
        descEl.style.display = "none";
        erorEl.style.display = "block";
        erorEl.innerText = error.message;
  });

});


    modeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    body.classList.toggle("light");
});
