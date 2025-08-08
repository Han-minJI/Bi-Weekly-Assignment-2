const inputField = document.querySelector("#email");
const submitBtn = document.querySelector(".btn-submit");
const emailForm = document.querySelector(".email-form");
const successEmail = document.querySelector(".input-email");
const upperContent = document.querySelector(".upper-content");
const lowerContent = document.querySelector(".success-container");

const btnReturnMain = document.querySelector(".btn-return");

submitBtn.addEventListener("click", function (e) {
  e.preventDefault();
  if (!inputField.validity.valid) {
    emailForm.classList.add("show-required");
  } else {
    emailForm.classList.remove("show-required");
    const inputEmail = inputField.value;
    successEmail.textContent = inputEmail;

    upperContent.classList.add("hidden");
    lowerContent.classList.remove("hidden");
  }
});

btnReturnMain.addEventListener("click", function () {
  upperContent.classList.remove("hidden");
  lowerContent.classList.add("hidden");
});
