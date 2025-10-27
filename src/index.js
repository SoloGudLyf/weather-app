async function weatherData(location) {
  let response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=RL9EA2Y2ENVPDBE74HBWVQFGF`,
  );

  response = await response.json();
  return response;
}

console.log(weatherData("london"));
