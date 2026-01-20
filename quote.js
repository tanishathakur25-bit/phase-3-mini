let quotes = [
  "Believe in yourself.",
  "Practice makes perfect.",
  "Never give up.",
  "Success comes with hard work.",
  "Stay positive."
];
//get html elementss
let quoteEl = document.getElementById("quote");
let btn = document.getElementById("btn");

//show random quote on button click
btn.addEventListener("click", function () {

  let randomIndex = Math.floor(Math.random() * quotes.length);

  quoteEl.innerText = quotes[randomIndex];
});
