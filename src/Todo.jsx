import React, { useState } from 'react'

function Todo() {

    const [input, setInput] = useState();
    const [todos, setTodos] = useState([]);

    function getData(e) {
        setInput(e.target.value);
    }
    function add() {
        setTodos([...todos, { title: input, done: false }]);
    }
    function makeDone(index) {
        todos[index].done = !todos[index].done;
        setTodos([...todos]); // overwire in new place to make rerender
    }
    return (
        <div>
            <input type="text" placeholder='eenter your task' onChange={getData} />
            <br />
            <button onClick={add}>save</button>

            <ul>
                {todos.map((item, index) => {
                    return <li style={item.done ? { backgroundColor: 'green' } : null} onClick={() => makeDone(index)}>{item.title}</li>
                })}
            </ul>

        </div>
    )
}

export default Todo