const menuButton = document.querySelector("#menu-btn");
const siteNav = document.querySelector("#site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    siteNav.classList.toggle("open"); // toggle adds or removes the class depending on the current state.
  });
}
