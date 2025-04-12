const form = document.getElementById("questionForm");
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailInput = document.getElementById("email");
  const confirmEmailInput = document.getElementById("confirmEmail");
  const email = emailInput.value;
  const confirmEmail = confirmEmailInput.value;

  if (email !== confirmEmail) {
    alert("Emails do not match!");
  }
})