const cityinput=document.querySelector("#city-input")
const searchbtn=document.querySelector("#search-btn")
const result=document.querySelector("#result")
const cityNameEl= document.querySelector("#city-name")
const tempEl= document.querySelector("#temperature")
const descEl= document.querySelector("#description")
const iconEl= document.querySelector("#icon")
const humidityEl= document.querySelector("#humidity")
const windEl= document.querySelector("#wind")
const msgEl=document.querySelector("#message")

searchbtn.addEventListener("click",function() {
    getweatherdata()
})
cityinput.addEventListener("keydown",function (e) {
    if (e.key==="Enter") {
        getweatherdata()
    }
})
async function getweatherdata() {
    const city=cityinput.value.trim()
    if(city===""){
        msgEl.textContent="enter your city name"
        result.style.display="none"
        return

    }
    msgEl.textContent="loading ..."
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=033808f32f08399d3675c6c560b4c451&units=metric`
    try {
        
        const response=await fetch(url)
        if (!response.ok) {
            msgEl.textContent="city not found"
            result.style.display="none"
            return
        }
        const data=await response.json()
        const cityName= data.name
        const temp= data.main.temp
        const humidity= data.main.humidity
        const description= data.weather[0].description
        const iconCode= data.weather[0].icon
        const wind= data.wind.speed
        cityNameEl.textContent = cityName
        tempEl.textContent     = Math.round(temp) + "°C"
        descEl.textContent     = description
        humidityEl.textContent = "Humidity: " + humidity + "%"
        windEl.textContent     = "Wind: " + wind + " m/s"
        iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`
       
        
        result.style.display = "block"
        msgEl.textContent=""
    } catch (error) {
        msgEl.textContent="something went wrong"
        result.style.display="none"
    }
   
}