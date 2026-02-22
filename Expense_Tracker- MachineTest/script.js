let totalIncome = 0;
let totalExpense = 0;

const submitBtn = document.getElementById("submit");
const list = document.getElementById("list");

// Load saved data when page opens
window.addEventListener("DOMContentLoaded", loadData);

// Get saved expenses or empty array
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

submitBtn.addEventListener("click", addExpense);

function addExpense() {

    let income = Number(document.getElementById("income").value);
    let amount = Number(document.getElementById("amount").value);
    let item = document.getElementById("item").value;

    if (income > 0) {
        totalIncome = income;
        localStorage.setItem("income", totalIncome);
    }

    const expenseObj = {
        id: Date.now(),
        item: item,
        amount: amount
    };

    expenses.push(expenseObj);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpense(expenseObj);

    updateUI();

    document.getElementById("amount").value = "";
    document.getElementById("item").value = "";
}

function displayExpense(expense) {

    let li = document.createElement("li");
    li.innerText = expense.item + " - ₹ " + expense.amount + " ";
    li.classList.add("Expense_list");

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {

        expenses = expenses.filter(e => e.id !== expense.id);

        localStorage.setItem("expenses", JSON.stringify(expenses));

        li.remove();
        updateUI();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
}

function updateUI() {

    totalIncome = Number(localStorage.getItem("income")) || 0;

    totalExpense = expenses.reduce((total, e) => total + e.amount, 0);

    document.getElementById("totalIncome").innerText = totalIncome;
    document.getElementById("totalExpense").innerText = totalExpense;
    document.getElementById("balance").innerText = totalIncome - totalExpense;
}

function loadData() {

    totalIncome = Number(localStorage.getItem("income")) || 0;

    expenses.forEach(displayExpense);

    updateUI();
}