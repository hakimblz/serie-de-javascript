class BankAccount {

     constructor(holderName, initialBalance = 0) {
        this.holderName = holderName;
        this.balance=initialBalance;
}

    deposit(amount){
        if (amount >0){
            this.balance+=amount ;
            console.log(`${amount} déposé, nouveau solde : ${this.balance}`)
        } else{
            console.log('Dépôt échoué, montant invalide.');
        }
    }
    withdraw(amount){
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log(`${amount} retiré, nouveau solde : ${this.balance}`);
        } else {
            console.log('Retrait échoué, montant invalide ou solde insuffisant.');
        }
    }
    checkbalance(){
        console.log(`solde actuele : ${this.balance}`)
    }
}

// Utilisation de la classe (en dehors de la définition de classe)
let account0 = new BankAccount("hakim",10000);
account0.deposit(500);
account0.withdraw(200);
account0.checkbalance();
