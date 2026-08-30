function getUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
      let container = document.getElementById("cards");
      container.innerHTML = "";

      data.forEach(user => {
        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
          <h3>${user.name}</h3>
          <p>📧 ${user.email}</p>
          <p>🌍 ${user.address.city}</p>
        `;

        container.appendChild(card);
      });
    })
    .catch(err => console.log(err));
}