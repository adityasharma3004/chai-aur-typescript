interface Todo {
    userId: number
    id: number
    title: string
    completed: boolean
}

const fetchData = async () => {
    try {
        const res= fetch("https://jsonplaceholder.typicode.com/todos/1")
    } catch (error) {
        
    }
}