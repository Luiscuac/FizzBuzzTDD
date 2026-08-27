import FizzBuzz from "./FizzBuzz.js";

const first = document.querySelector("#numero");
const form = document.querySelector("#Fizz_Buzz-form");
const div = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstNumber = Number.parseInt(first.value);

  div.innerHTML = "<p>" + FizzBuzz(firstNumber) + "</p>";
});
