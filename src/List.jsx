import React, { useEffect, useState } from 'react'
import Card from './Card';

import { apiAxios } from './axiosInstance.js'
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getMoives } from './redux/slices/moiveSlice.js';
// List rendering
function List() {
    const location = useLocation();
    const [arr, setArr] = useState([]);
    const moive = useSelector(state => state.moiveReducer.movies)
    const dispatch = useDispatch();
    console.log("mounting")
    useEffect(() => {
        // apiAxios.get("https://api.themoviedb.org/3/movie/popular?api_key=7a1c19ea3c361a4d3cc53eb70ef8298c").
        //     then(res => {
        //         setArr(res.data.results); // rerender
        //     })

        dispatch(getMoives());
    }, [])
    return (
        // <div className='flex'>
        //     <Card title="ahmed" age={25} />
        //     <Card title="ali" age={35} />
        //     <Card title="sayed" age={77} />
        // </div>
        <ul>
            {moive.length == 0 ? <h1 className='bg-red-500 px-10 my-5 w-36'>Loading</h1> :
                <div className="flex flex-wrap gap-5">{moive.map((item) => <Card data={item} />)}</div>}
        </ul>
    )
}

export default List