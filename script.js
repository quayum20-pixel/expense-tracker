const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";

  const li = document.createElement("li");
  li.classList.add(transaction.amount < 0 ? "minus" : "plus");

  li.innerHTML = `
    ${transaction.text} 
    <span>${sign}$${Math.abs(transaction.amount)}</span>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
  `;

  list.appendChild(li);
}

function updateValues() {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((acc, num) => acc + num, 0).toFixed(2);
  const incomeTotal = amounts.filter(a => a > 0)
    .reduce((acc, num) => acc + num, 0).toFixed(2);
  const expenseTotal = (
    amounts.filter(a => a < 0)
      .reduce((acc, num) => acc + num, 0) * -1
  ).toFixed(2);

  balance.innerText = `$${total}`;
  income.innerText = `$${incomeTotal}`;
  expense.innerText = `$${expenseTotal}`;
}

function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  init();
}

function addTransaction(e) {
  e.preventDefault();

  const newTransaction = {
    id: Math.floor(Math.random() * 1000000),
    text: text.value,
    amount: +amount.value
  };

  transactions.push(newTransaction);
  addTransactionDOM(newTransaction);
  updateValues();
  updateLocalStorage();

  text.value = "";
  amount.value = "";
}

form.addEventListener("submit", addTransaction);

function init() {
  list.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

init();