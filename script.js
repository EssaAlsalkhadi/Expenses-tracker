const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEl.addEventListener("submit", addTransaction);

function addTransaction(e) {
    e.preventDefault();

    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value);

    if (!description || isNaN(amount)) return;

    transactions.push({
        id: Date.now(),
        description,
        amount
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();

    transactionFormEl.reset();
}

function updateTransactionList() {
    transactionListEl.innerHTML = "";

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach(transaction => {
        const transactionEl = createTransactionElement(transaction);
        transactionListEl.appendChild(transactionEl);
    });
}

function createTransactionElement(transaction) {
    const li = document.createElement("li");
    li.classList.add("transaction");
    li.classList.add(transaction.amount > 0 ? "income" : "expenses");

    li.innerHTML = `
        <span>${transaction.description}</span>
        <span>
            ${formatMoney(transaction.amount)}
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">×</button>
        </span>
    `;

    return li;
}

function updateSummary() {
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, val) => acc + val, 0);
    const income = amounts.filter(a => a > 0).reduce((acc, val) => acc + val, 0);
    const expenses = amounts.filter(a => a < 0).reduce((acc, val) => acc + val, 0);

    balanceEl.textContent = formatMoney(total);
    incomeAmountEl.textContent = formatMoney(income);
    expenseAmountEl.textContent = formatMoney(Math.abs(expenses));
}

function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateTransactionList();
    updateSummary();
}

function formatMoney(amount) {
    return `${amount < 0 ? "-" : ""}$${Math.abs(amount).toFixed(2)}`;
}

// Initial render
updateTransactionList();
updateSummary();
