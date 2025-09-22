let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let categories = JSON.parse(localStorage.getItem("categories")) || ["General", "Food", "Travel", "Shopping"];

const txList = document.getElementById("transactionList");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const loanEl = document.getElementById("loan");
const categorySelect = document.getElementById("category");
const filterType = document.getElementById("filterType");
const filterCategory = document.getElementById("filterCategory");

function renderCategories() {
  categorySelect.innerHTML = "";
  filterCategory.innerHTML = `<option value="all">All Categories</option>`;
  categories.forEach(cat => {
    let opt1 = doc


ument.createElement("option");
    opt1.value = cat; opt1.textContent = cat;
    categorySelect.appendChild(opt1);

    let opt2 = document.createElement("option");
    opt2.value = cat; opt2.textContent = cat;
    filterCategory.appendChild(opt2);
  });
  localStorage.setItem("categories", JSON.stringify(categories));
}

function addCategory(newCat) {
  if (!categories.includes(newCat) && newCat.trim() !== "") {
    categories.push(newCat);
    renderCategories();
  }
}

function addTransaction(tx) {
  transactions.push(tx);
  saveData();
  renderTransactions();
  updateSummary();
}

function editTransaction(index, updatedTx) {
  transactions[index] = updatedTx;
  saveData();
  renderTransactions();
  updateSummary();
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  saveData();
  renderTransactions();
  updateSummary();
}

function renderTransactions() {
  txList.innerHTML = "";
  let filtered = transactions.filter(tx => {
    return (filterType.value === "all" || tx.type === filterType.value) &&
           (filterCategory.value === "all" || tx.category === filterCategory.value);
  });

  filtered.forEach((tx, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${tx.desc} (${tx.category})</span>
      <span class="${tx.type}">Rs. ${tx.amount} [${tx.type}]</span>
      <div>
        <button onclick="startEdit(${index})">✏️</button>
        <button onclick="deleteTransaction(${index})">🗑️</button>
      </div>
    `;
    txList.appendChild(li);
  });
}

function updateSummary() {
  let balance = 0, income = 0, expense = 0, loan = 0;

  transactions.forEach(tx => {
    if (tx.type === "income") { income += tx.amount; balance += tx.amount; }
    else if (tx.type === "expense") { expense += tx.amount; balance -= tx.amount; }
    else if (tx.type === "loan") { loan += tx.amount; balance -= tx.amount; }
  });

  balanceEl.textContent = balance;
  incomeEl.textContent = income;
  expenseEl.textContent = expense;
  loanEl.textContent = loan;
}

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function startEdit(index) {
  const tx = transactions[index];
  document.getElementById("desc").value = tx.desc;
  document.getElementById("amount").value = tx.amount;
  document.getElementById("type").value = tx.type;
  document.getElementById("category").value = tx.category;

  document.getElementById("saveBtn").textContent = "Update Transaction";
  document.getElementById("saveBtn").onclick = (e) => {
    e.preventDefault();
    const updatedTx = {
      desc: document.getElementById("desc").value,
      amount: parseFloat(document.getElementById("amount").value),
      type: document.getElementById("type").value,
      category: document.getElementById("category").value,
    };
    editTransaction(index, updatedTx);
    document.getElementById("transactionForm").reset();
    document.getElementById("saveBtn").textContent = "Add Transaction";
    document.getElementById("saveBtn").onclick = handleAdd;
  };
}

function handleAdd(e) {
  e.preventDefault();
  const desc = document.getElementById("desc").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;
  const category = document.getElementById("category").value;
  if (!desc || !amount) return;
  const tx = { desc, amount, type, category };
  addTransaction(tx);
  document.getElementById("transactionForm").reset();
}

document.getElementById("transactionForm").addEventListener("submit", handleAdd);

document.getElementById("addCategoryBtn").onclick = () => {
  const newCat = prompt("Enter new category:");
  if (newCat) addCategory(newCat);
};

document.getElementById("clearAll").onclick = () => {
  if (confirm("Clear all transactions?")) {
    transactions = [];
    saveData();
    renderTransactions();
    updateSummary();
  }
};

filterType.onchange = renderTransactions;
filterCategory.onchange = renderTransactions;

renderCategories();
renderTransactions();
updateSummary();


let baseCash = parseFloat(localStorage.getItem("baseCash")) || 0;
const cashEl = document.getElementById("cashInHand");
const cashInput = document.getElementById("cashInput");
const setCashBtn = document.getElementById("setCash");

function updateCashInHand() {
  let balance = parseFloat(balanceEl.textContent) || 0;
  cashEl.textContent = baseCash + balance;
}

setCashBtn.onclick = () => {
  baseCash = parseFloat(cashInput.value) || 0;
  localStorage.setItem("baseCash", baseCash);
  updateCashInHand();
};

cashInput.value = baseCash; // preload
updateCashInHand();
