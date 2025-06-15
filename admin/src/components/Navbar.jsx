import React from 'react'
import {assets} from '../assets/assets'

const Navbar = () => {
    return(
        <>
            <img className='w-[max(10%, 80px)]' src={assets.logo} alt="Logo" />
            <button>Log Out</button>
        </>
    )
}

export default Navbar