const numbers = document.querySelectorAll(".num");
console.log(numbers);
const submitBtn = document.querySelector(".submit");

// ციფრების მასივი
let numbersArray = [1, 12, 8, 77, 200, 9];

let selectedNumDiv = null;
let previousNumDiv = null;

// for of loop
for (let numDiv of numbers) {
  numDiv.addEventListener("click", () => handleSelect(numDiv));
}

submitBtn.addEventListener("click", () => handleSubmit());

function handleSelect(numDiv) {
    numDiv.style.backgroundColor = "#fff";
    numDiv.style.color = "black";
    selectedNumDiv = numDiv.innerHTML;

    if (previousNumDiv && previousNumDiv !== numDiv) {
    //   previousNumDiv.style.backgroundColor = "#262e38";
    //   previousNumDiv.style.color = "#969fad";

      previousNumDiv.style = "none";
    }

    previousNumDiv = numDiv;
}

function handleSubmit() {
if (!selectedNumDiv) {
    alert("Please select a rating");
  } else {
    localStorage.setItem("selectedNumber", selectedNumDiv);
    window.location.href = "thanks.html";
  }
}