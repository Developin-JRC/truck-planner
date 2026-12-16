//GET HTML elements
const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("results");

async function getForecast(){

    
    const url = `https://geocoding-api.open-meteo.com/v1/forecast${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days${daysBox.value}`;
    console.log(url);
    const data = await fetch(Response.json());
    console.log(data);

     results.textContent = ""; //clear old results first
    
    for (let i = 0; i < data.daily.time.length; i++) {
        const item = document.createElement("li");
        item.className = "list-group-item";
        item.textContent = `${data.daily.time[i]}: high ${data.daily.temperature_2m_max[i]}°F, ${data.daily.precipitation_probability_max[i]}% chance of rain`;
        
        results.appendChild(item);
    }
}

 forecastBtn.addEventListener("click");