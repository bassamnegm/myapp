import { useState } from 'react';
import './card.css'

// child component 
// can get props from parent component 
// adn paint this props aka data aka content
function Card(props) {
    console.log(props);
    // const[data,setData]=useState(props);
    return (
        <div key={props.index} className="card">
            <img src="https://www.w3schools.com/howto/img_avatar.png" alt="Avatar" style={{ width: "100%" }} />
            <div className="container">
                <h4><b>{props.title}</b></h4>
                <p>Architect & Engineer</p>
            </div>
        </div>
    )
}

export default Card