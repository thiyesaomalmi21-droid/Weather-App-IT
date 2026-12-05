navigator.geolocation.getCurrentPosition((location) => {
  
  let latitude = location.coords.latitude;
  let long = location.coords.longitude;

  console.log(location.coords.latitude);
  console.log(location.coords.longitude);
  fetch(`https://api.weatherapi.com/v1/forecast.json?key=c6d3f6ac55664cbba5f92056261311&q=${latitude},${long}&days=1`).then(res => res.json()).then(data => {
    
    console.log(data.location.name);
    console.log(data.current.temp_c);
    const day = data.forecast.forecastday[0].day;
    let location = data.location.name;

    document.getElementById("locationLabel").innerText = `${location} , ${data.location.country}`;
    document.getElementById("conditionText").innerText = data.current.condition.text;
    const icon = document.getElementById("currentIcon");
    icon.src = `https:${data.current.condition.icon}`;
    icon.classList.remove("d-none");
    document.getElementById("currentTemp").innerHTML = `${data.current.temp_c}°C`
    document.getElementById("highLowText").textContent = `H: ${day.maxtemp_c}° · L: ${day.mintemp_c}° · Feels like ${data.current.feelslike_c}°`;

    document.getElementById("firstCard").innerHTML = `
  <p class="small text-secondary mb-2">Local Time: ${data.location.localtime}</p>
  <div class="d-flex justify-content-between mb-1">
    <span>Humidity:</span> <strong>${data.current.humidity}%</strong>
  </div>
  <div class="d-flex justify-content-between mb-1">
    <span>Wind:</span> <strong>${data.current.wind_kph} km/h</strong>
  </div>
  <div class="d-flex justify-content-between">
    <span>UV Index:</span> <strong>${data.current.uv}</strong>
  </div>
`;
  })

  //  loadWeatherinfo(location.coords.latitude+","+location.coords.longitude)

})


function search() {
  //console.log("Hello");
  document.getElementById("currentTemp").innerHTML = `Loading weather...`
  let city = document.getElementById("cityInput").value;

  fetch(`https://api.weatherapi.com/v1/forecast.json?key=c6d3f6ac55664cbba5f92056261311&q=${city}`).then(res => res.json()).then(data => {
    console.log(data.current.temp_c);
    document.getElementById("currentTemp").innerHTML = `${data.current.temp_c}°C`
    document.getElementById("highLowText").innerHTML = `H: ${data.forecast.forecastday[0].day.maxtemp_c}° · L: ${data.forecast.forecastday[0].day.mintemp_c}° · Feels like ${data.current.feelslike_c}°`
    document.getElementById("firstCard").innerHTML = `
  <p class="small text-secondary mb-2">Local Time: ${data.location.localtime}</p>
  <div class="d-flex justify-content-between mb-1">
    <span>Humidity:</span> <strong>${data.current.humidity}%</strong>
  </div>
  <div class="d-flex justify-content-between mb-1">
    <span>Wind:</span> <strong>${data.current.wind_kph} km/h</strong>
  </div>
  <div class="d-flex justify-content-between">
    <span>UV Index:</span> <strong>${data.current.uv}</strong>
  </div>
`;

  })




}

