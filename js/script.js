const input = document.querySelector("#text-input");
const output = document.querySelector("#output");
let timeoutId;

input.addEventListener("input", () => {
  clearTimeout(timeoutId);
  timeoutId = setTimeout(() => {
    output.textContent = input.value;
  }, 300);
});