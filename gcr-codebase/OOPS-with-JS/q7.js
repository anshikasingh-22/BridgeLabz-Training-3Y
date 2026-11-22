
class BankAccount {
    #balance;

    constructor(balance) {
        this.#balance = balance;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Invalid deposit amount");
        }

        this.#balance += amount;
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            throw new Error("Insufficient balance");
        }

        this.#balance -= amount;
    }

    getBalance() {
        return this.#balance;
    }
}

let account = new BankAccount(5000);

try {
    account.deposit(2000);
    console.log("Balance:", account.getBalance());
} catch (error) {
    console.log(error.message);
}

try {
    account.withdraw(10000);
} catch (error) {
    console.log(error.message);
}

console.log("Final Balance:", account.getBalance());
