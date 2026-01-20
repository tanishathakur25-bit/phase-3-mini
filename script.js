//get elements
let billInput = document.getElementById("bill");
let tipInput = document.getElementById("tip");
let peopleInput = document.getElementById("people");

let tipResult = document.getElementById("tipResult");
let totalResult = document.getElementById("totalResult");

let calcBtn = document.getElementById("calcBtn");

//calculate on button click
calcBtn.addEventListener("click", function () {

  let bill = Number(billInput.value);
  let tipPercent = Number(tipInput.value);
  let people = Number(peopleInput.value);

  if (bill === 0 || tipPercent === 0 || people === 0) {
    return;
  }

  let totalTip = (bill * tipPercent) / 100;
  let tipPerPerson = totalTip / people;
  let totalPerPerson = (bill + totalTip) / people;

  tipResult.innerText = "Tip per person: ₹" + tipPerPerson;
  totalResult.innerText = "Total per person: ₹" + totalPerPerson;
});

