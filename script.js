const b = document.getElementById("main_body");
const red_btn = document.getElementById("red-btn");
const blue_btn = document.getElementById("blue-btn");
const black_btn = document.getElementById("black-btn");
red_btn.addEventListener("click", function () {
  b.style.background = "rgba(208, 78, 78, 0.58)";
});
blue_btn.addEventListener("click", function () {
  b.style.background = "rgba(20, 173, 238, 0.58)";
});
black_btn.addEventListener("click", function () {
  b.style.background = "rgba(11, 11, 12, 0.58)";
});
