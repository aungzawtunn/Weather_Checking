var keyid = '182875153051c901a0e62083e6e308e3';
var url = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`;
var search = document.querySelector(".top-row input");
var  btn = document.querySelector(".top-row button");
var weatherimg = document.querySelector(".icon")




async function weatherInfo(city){
    var response = await fetch(url + city +`&appid=${keyid}`);
    if(response.status==404){
        document.querySelector(".Error").style.display = "block"; 
        document.querySelector(".weather").style.display ="none";
    }else{
    var data = await response.json();
    search.value = "";
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "&#8451";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
    if(data.weather[0].main == "Clouds"){
        weatherimg.src = "images/clouds.png";
    }else if(data.weather[0].main == "Clear"){
        weatherimg.src = "images/clear.png";
    }else if(data.weather[0].main == "Rain"){
        weatherimg.src = "images/rain.png";
    }else if(data.weather[0].main == "Drizzle"){
        weatherimg.src = "images/drizzle.png";
    }else if(data.weather[0].main == "Mist"){
        weatherimg.src = "images/mist.png";
    }
    document.querySelector(".weather").style.display ="block";
    document.querySelector(".Error").style.display = "none"; 


    }





    
}

    btn.addEventListener("click",(e)=>{
        e.preventDefault(); 
        weatherInfo(search.value);
    })