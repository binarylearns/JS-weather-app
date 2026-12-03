

const cityinput = document.getElementById("cityinput")
const searchbtn = document.getElementById("searchbtn")
const info = document.getElementById("info")

const sunrise = document.getElementById("sunrise")


async function getweather() {
    
    const city = cityinput.value.trim();
    if(city === "") 
    {
        info.textContent = "Please enter a city"
        return
    }

     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7dc1cf301bc0042ca1704c36cb7051a1&units=metric`;

     const response = await fetch(url);
     const data = await response.json();
     console.log(data)

    const sunRise = new Date(data.sys.sunrise * 1000)
    sunrise.textContent = sunRise.toLocaleTimeString();


}


searchbtn.addEventListener("click", getweather);




