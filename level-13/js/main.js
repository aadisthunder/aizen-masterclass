const searchForm = document.querySelector("#search-form");
const usernameInput = document.querySelector("#username-input");
const statusText13 = document.querySelector("#status-text");
const resultArea = document.querySelector("#result-area");

async function searchUser(username) {
  statusText13.textContent = "Searching GitHub...";
  resultArea.innerHTML = "";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error("User not found"); // ok is false for HTTP errors like 404.

    const user = await response.json();
    resultArea.innerHTML = createProfileCard(user); // Render the fetched data into the page once the request succeeds.
    statusText13.textContent = "Profile loaded.";
  } catch (error) {
    statusText13.textContent = "No profile found for that username.";
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  if (!username) return;
  searchUser(username);
});

searchUser(usernameInput.value);
