import { useState } from "react"
import { Link } from 'react-router'
import type { CartItem } from "../types/cart"

interface HeaderProps{
    setSearchValue: (
        value: string
    ) => void
    cartIDList: CartItem[]
}

function Header({setSearchValue, cartIDList}: HeaderProps){
    /* store searching content */
    const[tempSearchValue, setTempSearchValue] = useState('')

    return(
        <div className="w-full h-24 bg-gray-900 flex justify-between items-center fixed top-0 z-10">
            <p className="text-4xl w-150 ml-10 font-bold text-gray-200">E-Commerce System</p>
            <div className='flex w-full justify-center mr-30'>
                <input 
                    value={tempSearchValue} onChange={(e) => setTempSearchValue(e.target.value)}
                    className='w-[50%] h-12 rounded-l-md pl-4 bg-white text-xl hover:bg-gray-100' 
                    placeholder='Search items here'></input>
                <button
                    onClick={() => setSearchValue(tempSearchValue)}
                    className='cursor-pointer border-l-1 border-gray-300 text-xl h-12 w-30 rounded-r-md bg-gray-100 hover:bg-gray-50 hover:scale-102'>Search</button>
            </div>
            <div className='relative '>
                <button className='absolute right-18 top-[-10px] bg-red-500 h-7 w-7 rounded-full text-white font-bold z-20'>
                    {cartIDList.length}
                </button>
                <Link to={'/Cart'}>
                    <button className='cursor-pointer text-3xl font-bold mr-20  w-28 h-12 rounded-2xl text-gray-800 bg-amber-300 hover:bg-[#fddc6c] hover:shadow-[0_0_0_1px] hover:shadow-[#fddc6c]'>Cart</button>
                </Link>
            </div>
        </div>
    )
}

export default Header