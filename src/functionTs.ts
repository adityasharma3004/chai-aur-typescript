function makeChai(type: string, cups: number) {
    console.log(`Making ${cups} cups of ${type}`)
}
makeChai("masala", 2)


function getChaiPrice(): number {
    return 34
}
const getPrice = (): number => {
    return 50
}



function makeOrder(order: string) {
    if (!order) return null
    return order
}

// Function which does not return any useful value.
function logChai(): void {
    console.log("Chai is ready")
}


// function orderChai(type?:string){

// }
function orderChai(type: string = "Masala") {

}

function createChai(order: {
    type: string;
    sugar: number;
    size: "small" | "large"
}): number {
    return 4
}