import { useState } from 'react';
import './card.css'
import { NavLink, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { favContext } from './contextCondfig/favCountext';
import { addToFav } from './redux/slices/favSlice';
import { useDispatch } from 'react-redux';
// child component 
// can get props from parent component 
// adn paint this props aka data aka content
function Card({ data }) {

    const dispatch = useDispatch();
    const { fav, setFav } = useContext(favContext);
    const nav = useNavigate();
    // const[data,setData]=useState(props);
    function goTo() {
        console.log(data)
        nav(data.id.toString());
    }
    function addFun() {
        // alert("hi");
        dispatch(addToFav(data));

    }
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
            <button onClick={addFun}>add fav</button>
            {/* <NavLink className='bg-red-500' to={data.id + ""}>go</NavLink> */}
        </div>
    )
}

export default Card