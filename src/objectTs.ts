const chai = {
    name: "Masala chai",
    price: 20,
    isHot: true
}

// {
//     name:string;
//     price:number;
//     isHot:boolean;
// }
let tea: {
    name: string;
    price: number;
    isHot: boolean;
}

tea = {
    name: "ginger tea",
    price: 20,
    isHot: true
}




type Tea = {
    name: string;
    price: number;
    ingredients: string[];
}
const adrakChai: Tea = {
    name: "Adrak chai",
    price: 25,
    ingredients: ["ginger", "water", "milk", "tea"]
}


// duck type in ts
type Cup = { size: string }
let smallCup: Cup = { size: "200ml" }
let bigCup = { size: "500ml", material: "steel" }
smallCup = bigCup

type Brew = { brewTime: number }
const cofee = { brewTime: 5, beans: "Arabica" }
const chaiBrew: Brew = cofee




type Item = { name: string; quantity: number }
type Address = { street: string; pin: number }
type Order = {
    id: string
    items: Item[]
    address: Address
}




type Chai = {
    name: string
    price: number
    isHot: boolean
}
const updateChai = (updates: Partial<Chai>) => {
    console.log("Updating chai with ", updates)
}
updateChai({ price: 25 })
updateChai({ isHot: false })
updateChai({})



type ChaiOrder = {
    name?: string
    quantity?: number
}
const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order)
}