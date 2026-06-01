function Todos({ todos }) {


    return (
        <div style={{marginTop: "10px"}}>
            {todos.map((todo) => (
                <p>{todo}</p>
            ))}
        </div>
    )
}

export default Todos