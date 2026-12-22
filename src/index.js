const transactionList = document.getElementById("transaction-list")

let getNumber = document.getElementById("amount")

const balance = document.getElementById("balance")

const add = document.getElementById("add")

const error = document.querySelectorAll(".error")

let msg = document.getElementById("msg")

let currentBalance = 0

let transactions = JSON.parse(localStorage.getItem("transactions") || "[]")

let clearEl = document.getElementById("clear-btn")





add.addEventListener("click", function () {
    let number = Number(getNumber.value)

    if (getNumber.value === "") {
        return
    }

     currentBalance += number



    balance.textContent = "$" + currentBalance
    getNumber.value = ""
    addTransaction(number)
    localStorage.setItem("transactions", JSON.stringify(transactions))
    displayTransactions()
})



error.forEach(function (button) {
    button.addEventListener("click", function () {
        msg.textContent = "Sorry Not Available At The Moment"
    })

})




function addTransaction(amount) {
    transactions.push({
        name: "Successful",
        amount: amount
    })
}


function displayTransactions() {
    let output = ""
    for (let i = 0; i < transactions.length; i++) {
        output += `
        <div id="color">

        <span class="name-txt">
        ${transactions[i].name}
        </span>

        <span class="amount">
        $${transactions[i].amount}
        </span> <br>

        </div>

        `
    }

    transactionList.innerHTML = output
}

function clearHistory() {
    transactions = []
    localStorage.removeItem("transactions")
    displayTransactions()
}

displayTransactions()