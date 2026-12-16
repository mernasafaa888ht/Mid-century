const contactForm = document.getElementById('contactForm');
const contactName = document.getElementById('contactName');
const contactEmail = document.getElementById('contactEmail');
const contactMessage = document.getElementById('contactMessage');
const contactStatus = document.getElementById('contactStatus');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = contactName.value.trim();
  const email = contactEmail.value.trim();
  const message = contactMessage.value.trim();

  if (name === '' || email === '' || message === '') {
    contactStatus.textContent = 'Please fill in all the fields.';
    contactStatus.className = 'contact-status error';
  } else if (!email.includes('@') || !email.includes('.')) {
    contactStatus.textContent = 'Please enter a valid email.';
    contactStatus.className = 'contact-status error';
  } else {
    contactStatus.textContent = 'Thank you, ' + name + '! We will reply soon.';
    contactStatus.className = 'contact-status success';
    contactForm.reset();
  }
});
