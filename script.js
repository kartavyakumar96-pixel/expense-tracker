// 1. State (single source of truth)
let transactions = [];

// 2. DOM Element References
const balanceEl = document.getElementById("balance");
const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expense");

const transactionForm = document.getElementById("transaction-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const errorMsg = document.getElementById("error-msg");

const transactionList = document.getElementById("transaction-list");
const emptyState = document.getElementById("empty-state");

// 3. Helper Functions
const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
}

function clearError() {
  errorMsg.textContent = "";
  errorMsg.classList.add("hidden");
}

// 4. Render the Transaction List
function renderTransactions() {
  transactionList.innerHTML = "";

  if (transactions.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  transactions.forEach((tx) => {
    const li = document.createElement("li");
    li.classList.add("transaction-item", tx.type);
    li.dataset.id = tx.id;

    // Left side: title + category/date
    const leftDiv = document.createElement("div");

    const titleEl = document.createElement("p");
    titleEl.className = "transaction-title";
    titleEl.textContent = tx.title;

    const metaEl = document.createElement("p");
    metaEl.className = "transaction-meta";
    metaEl.textContent = `${tx.category} • ${tx.date}`;

    leftDiv.append(titleEl, metaEl);

    // Right side: formatted amount + Edit/Delete buttons (wired in Milestone 4)
    const rightDiv = document.createElement("div");
    rightDiv.className = "transaction-right";

    const amountEl = document.createElement("span");
    amountEl.className = "transaction-amount";
    const sign = tx.type === "income" ? "+" : "-";
    amountEl.textContent = `${sign}${formatCurrency(tx.amount)}`;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";

    rightDiv.append(amountEl, editBtn, deleteBtn);

    li.append(leftDiv, rightDiv);
    transactionList.appendChild(li);
  });
}


// 5. Calculate & Update Summary Cards
function updateSummary() {
  const totalIncome = transactions
    .filter((tx) => tx.type === "income")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpense = transactions
    .filter((tx) => tx.type === "expense")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const balance = totalIncome - totalExpense;

  totalIncomeEl.textContent = formatCurrency(totalIncome);
  totalExpenseEl.textContent = formatCurrency(totalExpense);
  balanceEl.textContent = formatCurrency(balance);
}

// Keeps the entire UI in sync with state
function renderApp() {
  renderTransactions();
  updateSummary();
}


// 6. Handle Form Submission
transactionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!title) {
    showError("Please enter a transaction title.");
    return;
  }

  if (!amountInput.value || Number.isNaN(amount) || amount <= 0) {
    showError("Please enter a valid amount greater than 0.");
    return;
  }

  if (!date) {
    showError("Please select a date.");
    return;
  }

  const newTransaction = {
    id: String(Date.now()),
    title,
    amount,
    type,
    category,
    date,
  };

  transactions.unshift(newTransaction);
  renderApp();

  transactionForm.reset();
  dateInput.value = getTodayDate();
  titleInput.focus();
});

// 7. Initial Setup on Page Load
dateInput.value = getTodayDate();
renderApp();