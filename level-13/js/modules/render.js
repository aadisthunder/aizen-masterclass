function createProfileCard(user) {
  return ` <!-- Template literals make it easier to build larger HTML strings. -->
    <article class="profile-card">
      <img src="${user.avatar_url}" alt="${user.login} avatar" />
      <div>
        <h2>${user.name ?? user.login}</h2>
        <p>${user.bio ?? "No bio added yet."}</p>
      </div>
      <div class="stats">
        <div class="stat"><strong>${user.public_repos}</strong><p>Repos</p></div>
        <div class="stat"><strong>${user.followers}</strong><p>Followers</p></div>
        <div class="stat"><strong>${user.following}</strong><p>Following</p></div>
      </div>
    </article>
  `;
}
