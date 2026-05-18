import { useState } from "react";


interface OrderformProps {
    onSubmit(order: { name: string; cups: number }): void
}

export function Orderform({ onSubmit }: OrderformProps) {

    const [name, setName] = useState<string>("Masala")
    const [cups, setCups] = useState<number>(1)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSubmit({ name, cups })
    }

    return <form onSubmit={handleSubmit}>
        <label>Chai Name</label>
        <input
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.validationMessage)}
        />
        <label>Cups</label>
        <input
            value={cups}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCups(Number(e.target.validationMessage) || 0)}
        />
        <button type="submit">Place order</button>
    </form>
}