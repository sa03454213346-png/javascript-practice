// ========================================
// Pattern 5 — Objects + Total (reduce)
// ========================================

// Diya hua:
const nameInput   = document.querySelector("#name-input")
const amountInput = document.querySelector("#amount-input")
const addBtn      = document.querySelector("#add-btn")
const ul          = document.querySelector("#list")
const totalEl     = document.querySelector("#total")

const expenses = []   // har expense ek OBJECT hoga -> { id, name, amount }


// TODO 1: render() function
//  - ul.innerHTML = "" (clear)
//  - expenses pe forEach -> har ek ka <li>: `${expense.name} - $${expense.amount}`
//  - TOTAL nikalo: saare amounts jama karo  ->  reduce use kar
//  - totalEl.textContent = total.toFixed(2)



// TODO 2: addExpense() function
//  - name = nameInput.value.trim()
//  - amount = Number(amountInput.value)
//  - validate: name khali na ho  &&  amount sahi number ho  &&  amount > 0
//  - expenses me push karo ek OBJECT: { id: Date.now(), name: name, amount: amount }
//  - render()  +  dono inputs clear



// Listener + page-load render (ye tu jod dena):
// addBtn.addEventListener("click", addExpense)
// render()
function render() {
    ul.innerHTML=""
    expenses.forEach(expense => {
        const newli=document.createElement("li")
        newli.innerHTML=`${expense.name}  ${expense.amount}$`
        ul.append(newli)
    });
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    totalEl.textContent = total.toFixed(2)
}
function addexpense() {
    const expname=nameInput.value.trim()
    const expamount=Number(amountInput.value)
    if(expname !="" && !isNaN(expamount) && expamount>0){
        const obj={
            id:Date.now(),
            name:expname,
            amount:expamount
        }
        expenses.push(obj)
        render()
        nameInput.value=""
        amountInput.value=""
    }
}
addBtn.addEventListener("click", addexpense)
render()