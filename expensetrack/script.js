const expenseForm = document.getElementById("expense-form");
const nameInput   = document.getElementById("expense-name");
const amountInput = document.getElementById("e-amount");
const expenseList = document.getElementById("expense-items");
const totalPrice  = document.getElementById("total-price");
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function renderexpenses() {
    expenseList.innerHTML = "";
    expenses.forEach(expense => {
        const newexpense = document.createElement("li");
        newexpense.innerHTML = `${expense.name} , ${expense.amount}
        <button data-id="${expense.id}">Delete</button>`;
        expenseList.append(newexpense);
    });
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    totalPrice.textContent = total.toFixed(2);
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

expenseForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const readexpense = nameInput.value.trim();
    const readamount = Number(amountInput.value);
    if (readexpense !== "" && !isNaN(readamount) && readamount > 0) {
        const obj = {
            id: Date.now(),
            name: readexpense,
            amount: readamount
        };
        expenses.push(obj);
        renderexpenses();
        nameInput.value = "";
        amountInput.value = "";
    }
});

expenseList.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") {
        const id = Number(e.target.getAttribute("data-id"));
        expenses = expenses.filter(expense => expense.id !== id);
        renderexpenses();
    }
});

renderexpenses();
