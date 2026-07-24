
type ChaiOrder = {
    type: string;
    sugar: number;
    strong: boolean
}

function makeChai(order: ChaiOrder) {
    console.log(order);
}
function serveChai(order: ChaiOrder) {
    console.log(order);
}



type TeaRecipe = {
    water: number;
    milk: number;
}

class MasalaChai implements TeaRecipe {
    water: 100;
    milk: 50
}


// type CupSize = "small" | "large"   
interface CupSize {
    size: "small" | "large"
}
class Chai implements CupSize {
    size: "small" | "large" = "large"
}


// type Response = {ok: true} | {ok: false}
// class myRes implements Response{
//     ok: boolean = true;
// }



type TeaType = "masala" | "ginger" | "lemon"

function orderChai(t: TeaType) {
    console.log(t);
}

type BaseChai = { teaLeaves: number }
type Extra = { masala: number }

type MasalaChaii = BaseChai & Extra

const cup: MasalaChaii = {
    teaLeaves: 2,
    masala: 1
}



type UserName = {
    username: string;
    bio?: string
}
const u1: UserName = { username: "Aditya" }
const u2: UserName = { username: "Aditya", bio: "On entrepreneur journey" }



type Config = {
    readonly appName: string;
    version: number
}
const cfg: Config = {
    appName: "Zenith",
    version: 1
}
// Cannot assign to 'appName' because it is a read-only property.
// cfg.appName= "Neet"
cfg.version = 2.0