// This file adds small interactive features to the VUORIMUO website.

const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const helloButton = document.getElementById('helloButton');
if (helloButton) {
  helloButton.addEventListener('click', () => {
    alert('Hello! Thank you for visiting VUORIMUO.');
  });
}
