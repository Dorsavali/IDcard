let card = document.getElementById("#idCard");
card.style.boxShadow = `5px 5px 25px lightgray`;

let title = [...document.getElementsByTagName("h2")];
title.forEach((item) => {
  item.style.color = `white`;
});

let answer = document.getElementsByClassName("answer");
for (let i = 0; i < answer.length; i++) {
  answer[i].style.fontFamily = `sans-serif`;
}

let button = document.querySelector(".button");
button.style.fontSize = `20px`;

let container = [...document.querySelectorAll(".container")];
container.forEach((item) => {
  item.style.fontWeight = `400`;
});
