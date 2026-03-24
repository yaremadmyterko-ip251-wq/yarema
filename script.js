const balanceEl = document.getElementById('balance');
const updatedEl = document.getElementById('updatedAt');
const historyEl = document.getElementById('history');
const formEl = document.getElementById('transactionForm');
const amountEl = document.getElementById('amount');
const typeEl = document.getElementById('type');

let balance = 2500;

const formatMoney = (value) =>
  new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
  }).format(value);

const render = () => {
  balanceEl.textContent = formatMoney(balance);
  updatedEl.textContent = new Date().toLocaleString('uk-UA');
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

render();
