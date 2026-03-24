const balanceEl = document.getElementById('balance');
const updatedEl = document.getElementById('updatedAt');
const historyEl = document.getElementById('history');
const formEl = document.getElementById('transactionForm');
const amountEl = document.getElementById('amount');
const typeEl = document.getElementById('type');
const registerFormEl = document.getElementById('registerForm');
const loginEl = document.getElementById('login');
const passwordEl = document.getElementById('password');
const savedLoginEl = document.getElementById('savedLogin');

let balance = 2500;
const STORAGE_KEY = 'bank_demo_user';

const formatMoney = (value) =>
  new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
  }).format(value);

const render = () => {
  balanceEl.textContent = formatMoney(balance);
  updatedEl.textContent = new Date().toLocaleString('uk-UA');
};

const renderSavedLogin = () => {
  const storedUser = localStorage.getItem(STORAGE_KEY);
  if (!storedUser) {
    savedLoginEl.textContent = '—';
    return;
  }

  const parsed = JSON.parse(storedUser);
  savedLoginEl.textContent = parsed.login;
};

const addHistoryItem = (type, amount) => {
  const li = document.createElement('li');
  li.className = 'history-item';

  const title = type === 'deposit' ? 'Поповнення' : 'Зняття';
  const signedAmount = type === 'deposit' ? `+${formatMoney(amount)}` : `-${formatMoney(amount)}`;

  li.innerHTML = `
    <span>${title}</span>
    <strong class="amount ${type}">${signedAmount}</strong>
  `;

  historyEl.prepend(li);
};

formEl.addEventListener('submit', (event) => {
  event.preventDefault();

  const amount = Number(amountEl.value);
  const type = typeEl.value;

  if (!amount || amount <= 0) return;

  if (type === 'withdraw' && amount > balance) {
    alert('Недостатньо коштів для зняття.');
    return;
  }

  balance = type === 'deposit' ? balance + amount : balance - amount;

  addHistoryItem(type, amount);
  render();
  formEl.reset();
});

registerFormEl.addEventListener('submit', (event) => {
  event.preventDefault();

  const login = loginEl.value.trim();
  const password = passwordEl.value.trim();

  if (!login || !password) return;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      login,
      password,
      createdAt: new Date().toISOString(),
    }),
  );

  renderSavedLogin();
  registerFormEl.reset();
  alert('Реєстрація успішна. Логін збережено.');
});

render();
renderSavedLogin();
