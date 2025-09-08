import React, { useState } from 'react'
import Card from './Card';
// List rendering
function List() {
    const [arr, setArr] = useState(["mohamed", "ali", "alaa", "sayed", "negm", "ahmed"]);
    return (
        // <div className='flex'>
        //     <Card title="ahmed" age={25} />
        //     <Card title="ali" age={35} />
        //     <Card title="sayed" age={77} />
        // </div>
        <ul>
            {
                arr.map((item, index) => {
                    return <Card index={index} title={item} />

                })
            }

        </ul>
    )
}

export default List