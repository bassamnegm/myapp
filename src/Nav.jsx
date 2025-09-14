import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Nav() {
    return (
        <nav class="bg-gray-800 p-4">
            <div class="container mx-auto flex justify-between items-center">
                <a href="#" class="text-white text-lg font-bold">MyLogo</a>
                <div class="space-x-4">
                    <NavLink to="home" class="text-gray-300 hover:text-white">Home</NavLink>
                    <NavLink to="form" class="text-gray-300 hover:text-white">login</NavLink>
                    <NavLink to="movie" class="text-gray-300 hover:text-white">page</NavLink>
                    <NavLink to="fav" class="text-gray-300 hover:text-white">fav</NavLink>
                </div>
            </div>
        </nav>
    )
}

export default Nav