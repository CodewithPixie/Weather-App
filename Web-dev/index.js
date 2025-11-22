const apiKey = '0e540ed68b46ff4dddfa45bcd03dfe1c'
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

const temperatureElement = document.getElementById('temperature');
const locationElement = document.getElementById('location');
const descriptionElement = document.getElementById('description');


const inputWeather = document.getElementById('local-input');
const searchButton = document.getElementById('search-btn');


searchButton.addEventListener('click', () => {
  const location = inputWeather.value;
    if(location) {
      fetchWeather(location);
    }
});  

function fetchWeather(location) {
    const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`;


  fetch(url)
  .then(response => response.json())
  .then(data => {

    if(data.cod !== 200) {
      locationElement.textContent = "Location not found";
      temperatureElement.textContent = " ";
      descriptionElement.textContent = " ";
      return;
    }


    locationElement.textContent = data.name;
    temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
    descriptionElement.textContent = data.weather[0].description;

      inputWeather.value = "";
  })

  .catch(error => {
      console.error('Error fethcing weather data: ', error);
  })
  

}

