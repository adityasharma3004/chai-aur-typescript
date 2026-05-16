const chaiFlavours: string[] = ["masala", "adrak"]
const chaiPrice: number[] = [10, 15, 20, 30]
const rating: Array<number> = [4.5, 5.2]

type Chai = {
    name: string,
    price: number
}
const menu: Chai[] = [
    { name: "masala", price: 10 },
    { name: "maadraksala", price: 15 }
]

const cities: readonly string[] = ["pune", "delhi"]
// cities.push("kolkata") 

const table: number[][] = [
    [1, 2, 3],
    [4, 5, 6]
]

//Tuples
let chaiTuple: [string, number];
chaiTuple = ["Masala", 20]
// chaiTuple = [20, "Masala"]

let userInfo: [string, number, boolean?]
userInfo = ["hitesh", 100]
userInfo = ["hitesh", 100, true]

const location: readonly [number, number] = [28.66, 23.4]


const chaiItems: [name: string, price: number] = [
    "masala", 25
]


//enums
enum CupSize {
    SMALL,
    MEDIUM,
    LARGE,
}
const size = CupSize.LARGE

enum status {
    PENDING = 100,
    SERVED,//101
    CANCELLED//102
}

enum ChaiType {
    MASALA = "masala",
    GINGER = "ginger"
}
function makeChai(type: ChaiType) {
    console.log(`Making: ${type}`)
}
makeChai(ChaiType.GINGER)
// makeChai("masala")

enum RandomEnum {
    ID = 1,
    NAME = "chai"
}

const enum Sugars {
    LOW = 1,
    MEDIUM = 2,
    HIGH = 3
}

let t: [string, number] = ["chai", 10]
t.push("extra") // unexpected behaviour ( litle bit )