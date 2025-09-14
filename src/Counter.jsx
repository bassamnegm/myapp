//Hooks
import { useState } from "react";
function Counter() {
    console.log("counter")
    // let counter=0;
    let [counter, setCounter] = useState(1000);
    const [arr, setArr] = useState([10, 20, 30])
    let [user, setUser] = useState({ name: "ahmed", age: 25 })
    function add() {
        // setCounter(counter + 1);
        arr.push(77);
        setArr(arr)
        // setUser({ ...user, name: "ali", age: user.age + 1 }); // new place with same data 
    }
    return (
        <div>

            <h1>{user.name}</h1>
            <h1>{user.age}</h1>
            <h2>{arr}</h2>
            {/* <h2>{user.toString()}</h2> */}

            <button onClick={add}>inc</button>
        </div>
    )
}

export default Counter