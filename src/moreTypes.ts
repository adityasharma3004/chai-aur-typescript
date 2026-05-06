let response: any = "42"

// let numericLength:number = response.length

// type assertion (forceful)
let numericLength: number = (response as string).length


type Book = {
    name: string
}

let bookString = '{"name":"Who moved my cheese"}'
let bookObject = JSON.parse(bookString) as Book


const inputElement = document.getElementById("username") as HTMLInputElement



let value: any;
value = "chai"
value = [1, 2, 3]
value = 2.5
value.toUpperCase()

let newValue: unknown;
newValue = "chai"
newValue = [1, 2, 3]
newValue = 2.5
// newValue.toUpperCase()
if (typeof newValue === "string") {
    newValue.toUpperCase()
}