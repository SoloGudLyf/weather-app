import "./styles.css";

const location = document.querySelector("#location");
const searchBtn = document.querySelector("#searchBtn");
const displayArea = document.querySelector(".displayArea");
const convertBtn = document.createElement("button");
let apiResponse;
let convert = true;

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
    displayArea.innerHTML = "";
    displayArea.appendChild(errorDiv);
    document.querySelector(".convertBtn").innerHTML = "";
  }
  location.value = "";
  convertBtn.addEventListener("click", convertToSI);
});

async function weatherData(location) {
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=RL9EA2Y2ENVPDBE74HBWVQFGF`;
  displayArea.textContent = "Loading ...";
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
  tempDiv.innerHTML = `Temperature: <span class="temp">${temp} °F</span>`;
  displayArea.appendChild(tempDiv);

  const feelsDiv = document.createElement("div");
  let feels = apiResponse.currentConditions.feelslike;
  feelsDiv.innerHTML = `Feels like: <span class="feels">${feels} °F</span>`;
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
  windSpeedDiv.innerHTML = `Wind speed: <span class="windSpeed">${windSpeed} mph</span>`;
  displayArea.appendChild(windSpeedDiv);

  const condDiv = document.createElement("div");
  let condition = apiResponse.description;
  condDiv.innerHTML = `Condition: <span>${condition}</span>`;
  displayArea.appendChild(condDiv);

  const btnText = convert ? "Convert to SI units" : "Convert to Imperial units";
  convertBtn.innerHTML = btnText;
  document.querySelector(".convertBtn").appendChild(convertBtn);
}

function convertToSI() {
  const temp = document.querySelector(".temp");
  const feels = document.querySelector(".feels");
  const windSpeed = document.querySelector(".windSpeed");

  if (convert) {
    let tempCelsius = ((apiResponse.currentConditions.temp - 32) * 5) / 9;
    let feelsCelsius = ((apiResponse.currentConditions.feelslike - 32) * 5) / 9;
    let windSpeedSI =
      (apiResponse.currentConditions.windspeed * 3600) / 1609.34;
    temp.innerHTML = `${tempCelsius.toFixed(1)} ℃`;
    feels.innerHTML = `${feelsCelsius.toFixed(1)} ℃`;
    windSpeed.innerHTML = `${windSpeedSI.toFixed(1)} m/s`;
  } else {
    let tempFahr = apiResponse.currentConditions.temp;
    let feelsFahr = apiResponse.currentConditions.feelslike;
    let windSpeedImp = apiResponse.currentConditions.windspeed;
    temp.innerHTML = `${tempFahr} °F`;
    feels.innerHTML = `${feelsFahr} °F`;
    windSpeed.innerHTML = `${windSpeedImp} mph`;
  }
  convert = convert ? false : true;
  const btnText = convert ? "Convert to SI units" : "Convert to Imperial units";
  convertBtn.innerHTML = btnText;
}
