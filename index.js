let season = prompt("select a season: winter, summer, autumn, monsoon").toLowerCase();
let img = document.getElementById("seasonimg");
if(season ==="winter") {
    document.body.style.backgroundImage = "URL('https://i.pinimg.com/originals/e4/a6/b9/e4a6b92746b595562938d01b6a5e4445.gif')";
      img.src="https://i.pinimg.com/originals/ba/c9/e6/bac9e6ede87982e463e94d8f309157d1.gif"; 
}else if(season === "summer"){
    document.body.style.backgroundImage = "URL(https://www.icegif.com/wp-content/uploads/icegif-942.gif)"; img.src="https://media4.giphy.com/media/v1.Y2lkPTZjMDliOTUyd2FsMW9lemgzZ3YwMDM5ZnF4amR0cm42aHMyMG83bjRocDZhbWFoaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/qNn2TfSNSfnJNOZjCy/200w.gif";
}else if(season === "autumn"){
    document.body.style.backgroundImage = "URL(https://theyearofhalloween.com/wp-content/uploads/2014/09/fall-leaves-autumn-gif-1.gif)"; img.src="https://media2.giphy.com/media/v1.Y2lkPTZjMDliOTUycjN2andzc2VlNHhlN2s4cXQ5eHpocnI0YTZyNjVoNWd2cXB3czNoOSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/8sZVPAKfuQtLIFpwST/200w.gif";
}else if(season ==="monsoon"){
    document.body.style.backgroundImage = "URL(https://assets.clip-studio.com/en-us/description/2040112/img/ffd1be02a4-0f41-2e82-afb1-11ebeb4979.gif)"; img.src="https://clipart-library.com/2023/girl-rain.gif";
}