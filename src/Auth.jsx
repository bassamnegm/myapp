import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function Auth() {
    let flag = localStorage.getItem("token");
    return (
        <>
            {flag ? <Outlet /> : <Navigate to="form" />}
        </>
    )
}

export default Auth