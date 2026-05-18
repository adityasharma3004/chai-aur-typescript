import './App.css'
import { ChaiCard } from './components/ChaiCard'
import { Counter } from './components/Counter'
import { ChaiList } from './components/ChaiList'
import type { Chai } from './types'
import { Orderform } from './components/Orderform'
import { Card } from './components/Card'


const menu: Chai[] = [
  { id: 1, name: "Masala", price: 25 },
  { id: 2, name: "Ginger", price: 50 },
  { id: 3, name: "Lemon", price: 35 },
]

function App() {

  return (
    <>
      {/* <div>

        <h1>React with Typescript</h1>
        <ChaiCard
          name="headphones"
          price={5000}
          isSpecial={true}
        />
      </div>
      <div>
        <Counter />
      </div>
      <div>
        <ChaiList
          items={menu}
        />
      </div> */}
      <div>
        <Orderform
          onSubmit={(order) => {
            console.log("placed", order.name, order.cups)
          }}
        />
      </div>

      <div>
        <Card
          title='Chai aur Typescript'
          footer={<button>Order Now</button>}
        />
      </div>
    </>
  )
}

export default App
