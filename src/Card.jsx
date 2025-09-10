import { useState } from 'react';
import './card.css'

// child component 
// can get props from parent component 
// adn paint this props aka data aka content
function Card({ data }) {
    console.log(data);
    // const[data,setData]=useState(props);
    return (
        <div className="max-w-sm rounded overflow-hidden shadow-lg">
            <img
                className="w-full"
                src={`https://image.tmdb.org/t/p/w500/${data.poster_path}`}
                alt="Sunset in the mountains"
            />
            <div className="px-6 py-4">
                <div className="font-bold text-xl mb-2">{data.original_title}</div>
                <p className="text-gray-700 text-base">
                    {data.overview}
                </p>
            </div>

        </div>
    )
}

export default Card