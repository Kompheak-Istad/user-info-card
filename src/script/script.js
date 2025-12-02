const form = document.getElementById("userForm");
const diplsyCard = document.getElementById("displayCard");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const email = document.getElementById("email").value;
  const position = document.getElementById("position").value;
  const file = document.getElementById("myfile").files[0];

  const reader = new FileReader();
  reader.onload = function () {
    document.getElementById("cardImage").src = reader.result;
  };
  reader.readAsDataURL(file);

  document.getElementById("cardName").textContent = name;
  document.getElementById("cardAge").textContent = "Age: " + age;
  document.getElementById("cardEmail").textContent = "Email: " + email;
  document.getElementById("cardPosition").textContent = "Position: " + position;

  displayCard.classList.remove("hidden");
});