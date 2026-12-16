const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const showPassword = document.getElementById('showPassword');
const loginMessage = document.getElementById('loginMessage');

showPassword.addEventListener('change', () => {
  if (showPassword.checked) {
    loginPassword.type = 'text';
  } else {
    loginPassword.type = 'password';
  }
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = loginEmail.value.trim();
  const password = loginPassword.value;

  if (email === '' || password === '') {
    loginMessage.textContent = 'Please fill in your email and password.';
    loginMessage.className = 'login-message error';
  } else if (!email.includes('@') || !email.includes('.')) {
    loginMessage.textContent = 'Please enter a valid email.';
    loginMessage.className = 'login-message error';
  } else if (password.length < 6) {
    loginMessage.textContent = 'Password must be at least 6 characters.';
    loginMessage.className = 'login-message error';
  } else {
    loginMessage.textContent = 'Welcome back! You are logged in.';
    loginMessage.className = 'login-message success';
    loginForm.reset();
  }
});
