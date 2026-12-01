navigator.geolocation.getCurrentPosition((location) => {
  console.log("Hii");
  let latitude = location.coords.latitude;
  let long = location.coords.longitude;

  console.log(location.coords.latitude);
  console.log(location.coords.longitude);
  fetch(`https://api.weatherapi.com/v1/forecast.json?key=&q=${latitude},${long}&days=1`).then(res => res.json()).then(data => {
  console.log("Omalmi");
  console.log(data.location.name);
  console.log(data.current.temp_c);
  const day = data.forecast.forecastday[0].day;
  

  document.getElementById("currentTemp").innerHTML = `${data.current.temp_c}°C`
  document.getElementById("highLowText").textContent =`H: ${day.maxtemp_c}° · L: ${day.mintemp_c}° · Feels like ${data.current.feelslike_c}°`;
  //  document.getElementById("currentTemp").innerHTML=`${data.current.temp_c}°C`
  //  document.getElementById("highLowText").innerHTML=`H: --° · L: --° · Feels like ${data.current.feelslike_c}°`
})

  //  loadWeatherinfo(location.coords.latitude+","+location.coords.longitude)

})


function search() {
  //console.log("Hello");
  document.getElementById("currentTemp").innerHTML = `Loading weather...`
  let city = document.getElementById("cityInput").value;

  fetch(`https://api.weatherapi.com/v1/forecast.json?key=&q=${city}`).then(res => res.json()).then(data => {
    console.log(data.current.temp_c);
    document.getElementById("currentTemp").innerHTML = `${data.current.temp_c}°C`
    document.getElementById("highLowText").innerHTML = `H: ${data.forecast.forecastday[0].day.maxtemp_c}° · L: ${data.forecast.forecastday[0].day.mintemp_c}° · Feels like ${data.current.feelslike_c}°`
  })

}

