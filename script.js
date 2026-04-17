function submitForm(event) {
  event.preventDefault();

  const popup = document.getElementById("popup");
  const form = document.querySelector(".contact-form-box form");

  popup.style.display = "flex";

  form.style.opacity = "0";

  setTimeout(() => {
    form.reset();
    form.style.opacity = "1";
  }, 300);
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function scrollToContact() {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth"
  });
}