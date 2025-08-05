// Theme toggle
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});


// Elements
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const formMessage = document.getElementById('formMessage');
const submitBtn = document.getElementById('submitBtn');

// Regex patterns
const nameRegex = /^[a-zA-Z\s]{3,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Validation functions
function validateName() {
  const nameValue = nameInput.value.trim();
  if (!nameRegex.test(nameValue)) {
    nameError.textContent = 'Full name must be at least 3 letters';
    return false;
  } else {
    nameError.textContent = '';
    return true;
  }
}

function validateEmail() {
  const emailValue = emailInput.value.trim();
  if (!emailRegex.test(emailValue)) {
    emailError.textContent = 'Enter a valid email address';
    return false;
  } else {
    emailError.textContent = '';
    return true;
  }
}

// Live validation
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);

// Final submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();

  if (isNameValid && isEmailValid) {
    // Save to localStorage
    localStorage.setItem('subscriberName', nameInput.value.trim());
    localStorage.setItem('subscriberEmail', emailInput.value.trim());

    formMessage.textContent = '🎉 Thank you for subscribing!';
    formMessage.style.color = 'green';
    formMessage.style.animation = 'fadeIn 0.6s ease-in-out';

    submitBtn.disabled = true;
  } else {
    formMessage.textContent = '';
  }
});
