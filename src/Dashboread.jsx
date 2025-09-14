import React from 'react'
import { Outlet } from 'react-router-dom'

function Dashboread() {
    return (
        <div>

            <h1>Dashboread</h1>
            <Outlet />
        </div>
    )
}

export default Dashboread