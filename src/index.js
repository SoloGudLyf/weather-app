const location = document.querySelector("#location");
const searchBtn = document.querySelector("#searchBtn");

async function weatherData() {
  let response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=RL9EA2Y2ENVPDBE74HBWVQFGF`,
  );

  response = await response.json();
  return response;
}

console.log(weatherData("london"));

async function displayData() {
  const weatherData = await weatherData();

  const tempDiv = document.createElement("div");
  weatherData
    .then((res) => {
      res;
    })
    .then((res) => res.currentConditions);

  tempDiv.innerHTML = `Temperature: <span>`;
  const feelsDiv = document.createElement("div");
  const preciDiv = document.createElement("div");
  const preciTypeDiv = document.createElement("div");
  const humDiv = document.createElement("div");
  const windSpeedDiv = document.createElement("div");
  const condDiv = document.createElement("div");
}
