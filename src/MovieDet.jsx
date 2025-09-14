import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function MovieDet() {
    const path = useParams();
    console.log(path.id);
    const [data, setData] = useState();
    useEffect(() => {
        axios.get(`link/${path.id}`);

    }, [])
    return (
        <div>MovieDet</div>
    )
}

export default MovieDet