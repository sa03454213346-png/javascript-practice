function getWeather() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Weather: 25°C"), 2000)
    })
}
function getNews() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("News: 5 headlines"), 2000)
    })
}

async function run() {
    const [weather, news] = await Promise.all([getWeather(), getNews()])
    console.log(weather)   
    console.log(news)     } 
run()