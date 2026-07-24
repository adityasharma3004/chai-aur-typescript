function getChai(kind: string | number) {
    if (typeof kind === "string") {
        return `Making ${kind} chai...`
    }
    return `Chai order: ${kind}`
}

function serveChai(msg?: string) {
    if (msg) {
        return `serving ${msg}`
    }
    return `serving masala chai`
}

function orderChai(size: "small" | "medium" | "large" | number) {
    if (size === "small") {
        return `small cutting chai...`
    }
    if (size === 'medium' || size === "large") {
        return `make extra chai`
    }
    return `chai order #${size}`
}

class kulhadChai {
    serve() {
        return `serving kulhad chai`
    }
}
class cuttingChai {
    serve() {
        return `serving cutting chai`
    }
}

function serve(chai: kulhadChai | cuttingChai) {
    if (chai instanceof kulhadChai) {
        return chai.serve()
    }
}

// custom type
type chaiOrder = {
    type: string,
    sugar: number
}

function isChaiOrder(obj: any): obj is chaiOrder {

    return (
        typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number"
    )
}

function serveOrder(item: chaiOrder | string) {
    if (isChaiOrder(item)) {
        return `Serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `Serving custom chai: ${item}`
}





type masalaChai = { type: "masala", spiceLevel: number }
type gingerChai = { type: "ginger", amount: number }
type elaichiChai = { type: "elaichi", aroma: number }

type Chai = masalaChai | elaichiChai | gingerChai

function makeChai(order: Chai) {
    switch (order.type) {
        case "masala":
            return `Masala chai`
            break;
        case "elaichi":
            return `Elaichi chai`
            break;
        case "ginger":
            return `Ginger chai`
            break;
    }
}

function brew(order: masalaChai | gingerChai) {
    if ("spiceLevel" in order) {
        return "Masala chai"
    }
}