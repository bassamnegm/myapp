import React, { useState } from 'react'
function Test() {
    console.log("hi from Test");
    let [islogin, setIsLogin] = useState(true);
    function changeData() {
        setIsLogin(!islogin);
    }
    // let rendering;
    // if (islogin == true)
    //     rendering = <h1>Hi mohamed</h1>
    // else
    //     rendering = <h1>Hi Nodbody</h1>
    return (
        <div>
            {/* {islogin == true ? <h1>Hi mohamed</h1> : null} */}
            {islogin == true && <h1>Hi Ahmed</h1>}
            <button onClick={changeData}>login</button>
        </div>
    )
}

export default Test