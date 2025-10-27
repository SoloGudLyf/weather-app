const location = document.querySelector("#location");
const searchBtn = document.querySelector("#searchBtn");
const displayArea = document.querySelector(".displayArea");
let apiResponse;

searchBtn.addEventListener("click", async () => {
  try {
    await weatherData(location.value);
    if (apiResponse) {
      displayData();
    }
  } catch (error) {
    console.error(`Could not fetch data`, error);
    const errorDiv = document.createElement("div");
    errorDiv.innerHTML = `Error fetching data, please try again or change location`;
    displayArea.appendChild(errorDiv);
  }
  location.value = "";
});

async function weatherData(location) {
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=RL9EA2Y2ENVPDBE74HBWVQFGF`;

  let response = await fetch(url);
  let data = await response.json();
  apiResponse = data;
  console.log(data);
}

function displayData() {
  displayArea.innerHTML = "";

  const placeDiv = document.createElement("div");
  let place = apiResponse.resolvedAddress;
  placeDiv.innerHTML = `Location: <span>${place}</span>`;
  displayArea.appendChild(placeDiv);

  const tempDiv = document.createElement("div");
  let temp = apiResponse.currentConditions.temp;
  tempDiv.innerHTML = `Temperature: <span>${temp}</span>`;
  displayArea.appendChild(tempDiv);

  const feelsDiv = document.createElement("div");
  let feels = apiResponse.currentConditions.feelslike;
  feelsDiv.innerHTML = `Feels like: <span>${feels}</span>`;
  displayArea.appendChild(feelsDiv);

  const preciDiv = document.createElement("div");
  let preci = apiResponse.currentConditions.precipprob;
  preciDiv.innerHTML = `Precipitation: <span>${preci}%</span>`;
  displayArea.appendChild(preciDiv);

  const preciTypeDiv = document.createElement("div");
  let preciType = apiResponse.currentConditions.preciptype || "none";
  preciTypeDiv.innerHTML = `Precipitation type: <span>${preciType}</span>`;
  displayArea.appendChild(preciTypeDiv);

  const humDiv = document.createElement("div");
  let humidity = apiResponse.currentConditions.humidity;
  humDiv.innerHTML = `Humidity: <span>${humidity}%</span>`;
  displayArea.appendChild(humDiv);

  const windSpeedDiv = document.createElement("div");
  let windSpeed = apiResponse.currentConditions.windspeed;
  windSpeedDiv.innerHTML = `Wind speed: <span>${windSpeed}</span>`;
  displayArea.appendChild(windSpeedDiv);

  const condDiv = document.createElement("div");
  let condition = apiResponse.description;
  condDiv.innerHTML = `Condition: <span>${condition}</span>`;
  displayArea.appendChild(condDiv);
}
