import React, { useState } from 'react'

function Form() {
    const [user, setUser] = useState({ name: "", password: "" });
    const [err, setErr] = useState({ name: "", password: "" });
    const [type, setType] = useState("text");


    function changeType() {
        if (type == "text") {
            setType('password')
        }
        else {
            setType("text");
        }
    }
    function changeData(e) {
        if (e.target.name == "username") {

            if (e.target.value.length < 5) {
                setErr({ ...err, name: "must enter more than 5 char" })
            }
            else {
                setErr({ ...err, name: "" });
                // store value of username in user state 
                setUser({ ...user, name: e.target.value });
            }
        }
        else if (e.target.name == "password") {
            if (e.target.value.length < 8) {
                setErr({ ...err, password: "must enter more than 8 char" })
            }
            else {
                setErr({ ...err, password: "" })

            }
        }
    }
    return (
        <div>
            <input name='username' style={err.name ? { border: "red solid 5px" } : null} onChange={changeData} type='text' placeholder='enter your name' />
            <br />
            {err.name && <small style={{ color: "red" }}>{err.name}</small>}
            <br />
            <input name='password' onChange={changeData} type={type} placeholder='enter your password' />
            <br />
            {err.password && <small style={{ color: "red" }}>{err.password}</small>}
            <button onClick={changeType}>change</button>
            <button>save</button>
        </div>
    )
}

export default Form