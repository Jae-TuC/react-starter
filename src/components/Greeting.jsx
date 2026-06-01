import { useState } from "react"

function Greeting() {
    const [name, setName] = useState("")
    return (
        <div>
            <h3>Personalized Greeting</h3>
            <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <p>Hello, {name || "Stranger"}! Welcome to Reactjs</p>
        </div>
    )
}

export default Greeting