// class Chai {
//     falvour: string;
//     price: number
//     constructor(flavour: string, price: number) {
//         this.falvour = flavour
//         this.price = price
//     }
// }
// const masalaChai = new Chai("ginger", 20)
// masalaChai.falvour = "masala"


// Access Modifier
class Chai {
    public flavour: string = "masala"
    private secretIngredient: string = "cardamum"

    reveal() {
        return this.secretIngredient // Ok
    }

    protected shopName = "Chai corner"
}
const c = new Chai()
c.reveal // to access c.secretIngredient



class Shop {
    protected shopName = "Chai corner2"
}
class Branch extends Shop {
    getName() {
        return this.shopName // OK
    }
}


class Wallet {
    #balance = 100 // private

    getBalance() {
        return this.#balance
    }
}
const w = new Wallet()


class Cup {
    readonly capacity: number = 250

    constructor(capacity: number) {
        this.capacity = capacity
    }
}


class ModernChai {
    private _sugar = 2 // _ is usually a convention for private

    get sugar() {
        return this._sugar
    }

    set sugar(value: number) {
        if (value > 5) throw new Error("Too sweet");
        this._sugar = value
    }
}
const chai = new ModernChai()
chai.sugar = 7


class EkChai {
    static shopName = "Chaicode caffe"

    constructor(public flavour: string) { }
}
console.log(EkChai.shopName);


abstract class Drink {
    abstract make(): void
}


class Heater {
    heat() { }
}
class ChaiMaker {
    constructor(private heater: Heater) { }

    make() {
        this.heater.heat        
    }
}