const card = document.getElementById('card');
const displayNumber = document.getElementById('displayNumber');
const displayName = document.getElementById('displayName');
const displayExpiry = document.getElementById('displayExpiry');
const displayCVV = document.getElementById('displayCVV');

const inputNumber = document.getElementById('cardNumber');
const inputName = document.getElementById('cardName');
const inputExpiry = document.getElementById('cardExpiry');
const inputCVV = document.getElementById('cardCVV');

// Número de tarjeta
inputNumber.addEventListener('input', () => {
  let value = inputNumber.value.replace(/\D/g, '').substring(0, 16);
  let formatted = value.match(/.{1,4}/g)?.join(' ') || '';
  inputNumber.value = formatted;

  const parts = value.padEnd(16, '*').match(/.{1,4}/g);
  displayNumber.textContent = parts.join(' ');
});

// Nombre
inputName.addEventListener('input', () => {
  const value = inputName.value.toUpperCase() || 'NOMBRE APELLIDO';
  displayName.textContent = value;
});

// Vencimiento
inputExpiry.addEventListener('input', () => {
  let value = inputExpiry.value.replace(/\D/g, '').substring(0, 4);
  if (value.length >= 3) {
    value = value.substring(0, 2) + '/' + value.substring(2);
  }
  inputExpiry.value = value;
  displayExpiry.textContent = value || 'MM/AA';
});

// CVV — flip al enfocar
inputCVV.addEventListener('focus', () => {
  card.classList.add('flipped');
});

inputCVV.addEventListener('blur', () => {
  card.classList.remove('flipped');
});

inputCVV.addEventListener('input', () => {
  const value = inputCVV.value.replace(/\D/g, '').substring(0, 3);
  inputCVV.value = value;
  displayCVV.textContent = value.padEnd(3, '*');
});