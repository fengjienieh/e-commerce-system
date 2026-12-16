import { Link } from "react-router"
import CartRightBar from "../components/CartRightBar"
import CartItemList from "../components/CartItemList"
import type { Product } from "../types/products"
import type { CartItem, CartOperation } from "../types/cart"
import type { Dispatch, SetStateAction } from "react"

interface CartProps{
    productsList: Product[]
    cartIDList: CartItem[]
    ChangeQuantity:(
        item: CartItem,
        operation: CartOperation
    ) => void
    setCartIDList: Dispatch<SetStateAction<CartItem[]>>
    selectList: number[]
    setSelectList: Dispatch<SetStateAction<number[]>>
}

function Cart({productsList, cartIDList, ChangeQuantity, setCartIDList, selectList, setSelectList}: CartProps){

    return(
    <>
        <div className="w-full h-24 bg-gray-900 flex justify-between items-center fixed top-0 z-10">
            <p className="text-4xl w-100 ml-10 font-bold text-gray-200">E-Commerce System</p>
            <div className='relative '>
            <Link to={'/'}>
                <button className='cursor-pointer text-3xl font-bold mr-20  w-28 h-12 rounded-2xl text-gray-800 bg-amber-300 
                    hover:bg-[#fddc6c] hover:shadow-[0_0_0_1px] hover:shadow-[#fddc6c]'>Home</button>
            </Link>
            </div>
        </div>

        <div className="flex gap-5 px-5 pt-28 bg-gray-100 min-h-screen">
            <CartItemList 
                productsList = {productsList}
                cartIDList = {cartIDList}
                ChangeQuantity = {ChangeQuantity}
                selectList = {selectList}
                setSelectList = {setSelectList}
                setCartIDList = {setCartIDList}/>

            <CartRightBar 
                productsList = {productsList}
                cartIDList = {cartIDList}
                selectList = {selectList}/>
        </div>

    </>
    )
}

export default Cart