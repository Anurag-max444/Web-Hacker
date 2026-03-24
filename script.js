function openGithub(){
    window.open("https://anurag-max444.github.io", "_blank");
}

function openCloud(){
    window.open("https://jackcloud.onrender.com", "_blank");
}

function openTelegram(){
    window.open("https://t.me/JoyAyush", "_blank");
}

function openBot(){
    window.open("https://t.me/jacklegend_bot", "_blank");
}

let text = "Accessing Secure System...";
let i = 0;

function typeEffect(){
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 50);
    }
}

typeEffect();