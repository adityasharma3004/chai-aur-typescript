interface Chai {
    flavour: string
    price: number
    milk?: boolean
}
const masalaChai: Chai = {
    flavour: "masala",
    price: 30
}

interface Shop {
    readonly id: number
    name: string
}
const s: Shop = {
    id: 1,
    name: "Chaicode cafee"
}

interface PriceCalculator {
    (price: number): number
}
const apply50: PriceCalculator = (p) => {
    return p * 0.5
}

interface TeaMachine {
    start(): void
    stop(): void
}
const machine: TeaMachine = {
    start() {
        console.log("Start")
    },
    stop() {
        console.log("stop")
    }
}

interface ChaiRating {
    [flavour: string]: number
}
const ratings: ChaiRating = {
    masala: 4.5,
    ginger: 5,
}

// Interface merge ho jate hai
interface User {
    name: string
}
interface User {
    age: number
}
const c: User = {
    name: "Aditya",
    age: 23
}

interface A { a: string }
interface B { b: string }

interface C extends A, B { }