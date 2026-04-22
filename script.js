// let student1 = {
//     name: "Alex",
//     email: "alex@gmail.com",
//     isLoggedIn: false,

//     logIn() {
//         this.isLoggedIn = true
//     },

//     logOut() {
//         this.isLoggedIn = false
//     }
// }

// student1.logIn()
// console.log(student1.isLoggedIn)

// console.log(typeof ["mango", "orange"])

class Students {
    constructor(name, email) {
        this.name = name
        this.email = email
        this.isLoggedIn = false
    }

    logIn() {
        this.isLoggedIn = true
    }

    logOut() {
        this.isLoggedIn = false
    }
}

class Admin extends Students {
    constructor(name, email) {
        super(name, email)
        this.bannedUsers = []
    }

    banUser(user) {
        this.bannedUsers.push()
        console.log(`${user} has been banned.`)
    }
}

const newAdmin = new Admin("Zainab", "zainab@gmail.com")
newAdmin.banUser("Femi")







// let student1 = new Students("Felix", "felix@gmail.com")
// let student2 = new Students("Malik", "malik@gmail.com")
// let student3 = new Students("Mary", "mary@gmail.com")

// student1.logIn()
// console.log(student1.isLoggedIn)

// student2.logOut()
// console.log(student2.isLoggedIn)

// class BankAccount {
//     constructor(owner, balance) {
//         this.owner = owner
//         this.balance = balance
//     }

//     deposit(amount) {
//         this.balance += amount
//     }

//     withdraw(amount) {
//         this.balance -= amount
//     }
// }

// const user1 = new BankAccount("Muhammad", 15000)
// const user2 = new BankAccount("Collins", 23000)
// const user3 = new BankAccount("Sola", 5700)

// user3.deposit(100000)
// console.log(user3.balance)

// user1.withdraw(5000)
// console.log(user1.balance)

// class Product {
//     constructor(name, price, stock) {
//         this.name = name
//         this.price = price
//         this.stock = stock
//     }

//     sell(quantity) {
//         if(this.stock - quantity < 0) {
//             console.log("Not enough stock")
//         } else {
//             this.stock -= quantity
//         }
//     }

//     restock(quantity) {
//         this.stock += quantity
//     }
// }

// const product1 = new Product("Shoe", 5000, 13)
// const product2 = new Product("Bag", 7500, 9)

// product2.restock(11)
// console.log(product2.stock)



// CLASSWORK

// Build a Product class from scratch. It should have:

// Properties: name, price, stock
// Method sell(quantity) — reduces stock by that quantity, but if stock would go below 0, log a warning and don't allow it
// Method restock(quantity) — increases stock

// Then create 2 different products and call some methods on them.