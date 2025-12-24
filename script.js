 
let count = 0;

const counterEl = document.getElementById("count");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  count++;
  counterEl.textContent = count;
})