let selectedNumber = localStorage.getItem("selectedNumber");

let rate = document.querySelector(".finalRate");

const backBtn = document.querySelector(".backBtn");

rate.innerHTML = selectedNumber;

backBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});
