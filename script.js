const form = document.getElementById('userForm');
const confirmation = document.getElementById('confirmation');

// Clear error on input focus
const inputs = form.querySelectorAll('input');
inputs.forEach(input => {
  input.addEventListener('focus', () => {
    const errorEl = document.getElementById(input.id + 'Error');
    if (errorEl) errorEl.textContent = '';
    confirmation.textContent = '';
  });
});

form.addEventListener('submit', function (e) {
  e.preventDefault();

  clearErrors();
  confirmation.textContent = '';

  let hasError = false;

  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const phone = this.phone.value.trim();
  const password = this.password.value;

  if (!name) {
    showError('nameError', 'Name is required.');
    hasError = true;
  }

  if (!email) {
    showError('emailError', 'Email is required.');
    hasError = true;
  } else if (!validateEmail(email)) {
    showError('emailError', 'Please enter a valid email address.');
    hasError = true;
  }

  if (!phone) {
    showError('phoneError', 'Phone number is required.');
    hasError = true;
  } else if (!validateIndianPhone(phone)) {
    showError('phoneError', 'Please enter a valid Indian phone number.');
    hasError = true;
  }

  if (!password) {
    showError('passwordError', 'Password is required.');
    hasError = true;
  } else if (!validatePassword(password)) {
    showError(
      'passwordError',
      'Password must be at least 8 characters, include uppercase, lowercase, and number.'
    );
    hasError = true;
  }

  if (!hasError) {
    confirmation.textContent = 'Form submitted successfully!';
    this.reset();
  }
});

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

function clearErrors() {
  const errors = document.querySelectorAll('.error');
  errors.forEach((e) => (e.textContent = ''));
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Indian phone validation: +91 optional, then 10 digits starting with 7-9
function validateIndianPhone(phone) {
  const re = /^(\+91[\-\s]?)?[789]\d{9}$/;
  return re.test(phone);
}

// Password strength: min 8 chars, at least 1 uppercase, 1 lowercase, 1 digit
function validatePassword(password) {
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return re.test(password);
}

// Show/hide password toggle
document.getElementById('togglePassword').addEventListener('change', function () {
  const passwordInput = document.getElementById('password');
  passwordInput.type = this.checked ? 'text' : 'password';
});
