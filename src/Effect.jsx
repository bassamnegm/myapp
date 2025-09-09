import React, { useEffect, useState } from 'react'


function Effect() {
    let [counter, setCounter] = useState(1);
    let [counter2, setCounter2] = useState(5);



    // every render this component this function run
    useEffect(() => {
        console.log("mouting")
        // run when component destroy unmount   clean up 

    })
    // this function one time after frist rednered did mount
    useEffect(() => {
        fetch("https://dummyjson.com/products").then(res => console.log("done"))
        // when i make sure component is done form rendering 
        console.log("did mount")
        // api call 
        return () => {
            console.log("component die")
        }
    }, [])

    useEffect(() => {
        console.log("run when update in counter");
    }, [counter])
    return (
        <div>
            <h1>{counter}</h1>
            <button onClick={() => setCounter(counter + 1)}>inc</button>
            <h1>{counter2}</h1>
            <button onClick={() => setCounter2(counter2 + 1)}>inc</button>
        </div>
    )
}

export default Effect