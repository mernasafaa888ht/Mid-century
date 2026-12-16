const chatToggle = document.getElementById('chatToggle');
const chatBox = document.getElementById('chatBox');
const chatClose = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const quickButtons = document.querySelectorAll('.quick-btn');

chatToggle.addEventListener('click', () => {
  chatBox.classList.toggle('open');
});

chatClose.addEventListener('click', () => {
  chatBox.classList.remove('open');
});

function addMessage(text, sender) {
  const msg = document.createElement('p');
  msg.className = 'msg ' + sender;
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function findPrices(text) {
  let reply = '';

  for (let i = 0; i < products.length; i++) {
    const item = products[i];
    const type = item.title.split(' ').pop().toLowerCase();

    if (text.includes(type)) {
      reply += item.title + ': ' + item.price + '\n';
    }
  }

  return reply;
}

function allPrices() {
  let reply = 'Our prices:\n';

  for (let i = 0; i < products.length; i++) {
    reply += products[i].title + ': ' + products[i].price + '\n';
  }

  return reply;
}

function getReply(text) {
  text = text.toLowerCase();
  const prices = findPrices(text);

  if (text.includes('shipping') || text.includes('delivery')) {
    return 'Delivery takes 3 to 5 days.';
  } else if (text.includes('return')) {
    return 'You can return any item within 14 days.';
  } else if (prices !== '') {
    return prices;
  } else if (text.includes('price')) {
    return allPrices();
  } else if (text.includes('bye')) {
    return 'Thank you for visiting!';
  } else if (text.includes('hello') || text === 'hi') {
    return 'Hello! How can I help you?';
  } else {
    return "Sorry, I didn't understand. Try: shipping, return, price or a product like chair.";
  }
}

function sendMessage(text) {
  if (text.trim() === '') return;

  addMessage(text, 'user');
  addMessage(getReply(text), 'bot');
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(chatInput.value);
  chatInput.value = '';
});

quickButtons.forEach(button => {
  button.addEventListener('click', () => {
    sendMessage(button.textContent);
  });
});

addMessage("Hi! I'm your decor assistant. Ask me about shipping, returns or prices, or type a product like chair or table.", 'bot');
