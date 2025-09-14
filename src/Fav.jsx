import React, { useContext } from 'react'
import { favContext } from './contextCondfig/favCountext'
import { useDispatch, useSelector } from 'react-redux';
import { removeFromFav } from './redux/slices/favSlice';

function Fav() {
    // const { fav, setFav } = useContext(favContext);
    const fav = useSelector(state => state.favReducer.fav);
    const dispatch = useDispatch();
    console.log(fav);

    function deleteData(id) {

        dispatch(removeFromFav(id));
    }
    return (
        <div>{
            fav.map((item) => <h1 onClick={() => deleteData(item.id)}>{item.title}</h1>)
        }</div>
    )
}

export default Fav