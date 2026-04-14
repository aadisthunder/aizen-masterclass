const themeButton = document.querySelector("#theme-btn");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark"); // The body is a useful global target for theme classes.
});
