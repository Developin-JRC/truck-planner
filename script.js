//GET HTML elements
const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("results");

async function getForecast(){
  const url = "https://geocoding-api.open-meteo.com/v1/search?name=Houston"+ `${citySelect.value}, ${daysBox.value}`;
  console.log(url);
  const data = await fetch(Response.json());
  console.log(data);
  forecastBtn.addEventListener("click");
}