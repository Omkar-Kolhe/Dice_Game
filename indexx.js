var randomNumber1 = Math.floor(Math.random() * 6 + 1); //1-6
var randomNumber2 = Math.floor(Math.random() * 6 + 1); //1-6

var randomImageSource1 = "images/dice" + randomNumber1 + ".png";
var randomImageSource2 = "images/dice" + randomNumber2 + ".png"

var image1 = document.querySelector(".dice .img1");
var image2 = document.querySelector(".dice .img2");

image1.setAttribute("src",randomImageSource1);
image2.setAttribute("src",randomImageSource2);

var headContent = document.querySelector("h1");

if(randomNumber1 > randomNumber2){
    headContent.textContent = "Player 1 Wins 🚩"
}else if(randomNumber2 > randomNumber1){
    headContent.textContent = "Player 2 Wins 🚩"
}else{
    headContent.textContent = "It's a Draw!"
}