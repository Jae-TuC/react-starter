import { useState } from "react"

function Counter(){
    const [count, setCount] = useState(0)
    
    return (
        <div>
            <h3>Counter</h3>
            <p>Value: {count}</p>
            <button onClick={() => setCount((c) => c+1)}>+1</button>
            <button onClick={() => setCount((c) => c-1)}>-1</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    )
}

export default Counter