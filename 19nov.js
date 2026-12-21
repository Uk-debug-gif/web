document.addEventListner("keydown",function(event) {
    var buttonName=event.key.toLowerCase();
    var audio = document.querySelector("*" + buttonName);
    if(audio !== null){
        audio.play();
    }
})