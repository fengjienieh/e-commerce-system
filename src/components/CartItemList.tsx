import type { CartItem, CartOperation } from "../types/cart"
import type { Product } from "../types/products"
import CartItemCard from "./CartItemCard"
import { Link } from "react-router"
import type { Dispatch, SetStateAction } from "react"

interface CartItemListProps{
    productsList: Product[]
    cartIDList: CartItem[]
    ChangeQuantity: (
        item: CartItem,
        operation: CartOperation
    ) => void
    selectList: number[]
    setSelectList: Dispatch<SetStateAction<number[]>>
    setCartIDList: Dispatch<SetStateAction<CartItem[]>>
}

function EmptyCart(){
    return(
        <div className="flex flex-col items-center mt-10">
            <p className="text-5xl mb-5">Nothing here</p>
            <Link to={'/'}>
                <p className="underline cursor-pointer hover:text-gray-500">Click here go shopping</p>
            </Link>
        </div>
    )
}
    
function CartItemList({productsList, cartIDList, ChangeQuantity, selectList, setSelectList, setCartIDList}: CartItemListProps){

    const selectedAll = cartIDList.length > 0 && 
            cartIDList.every(item => 
                selectList.includes(item.id)
    )

    function AddtoSelect(id: number){
        setSelectList(prev => 
                    prev.includes(id) 
                    ? prev.filter(item => item !== id)
                    : [...prev, id]
        )
    }

    function SelectAll(){
        setSelectList(selectedAll 
                    ? []
                    : cartIDList.map(item => item.id))
    }

    function DeleteSelected(){
        setCartIDList(prev =>
            prev.filter(item => !selectList.includes(item.id))
        )

        setSelectList([])
    }

    return(
        <div className="flex-1 min-w-0">
            {/* select all and delete select */}
            <div className="flex items-center mb-3 justify-end">
                <button onClick={SelectAll}
                    className={selectedAll ? 'shrink-0 border-1 w-5 h-5 ml-5 mr-3 rounded-md bg-amber-300 hover:scale-90 cursor-pointer ' : 'shrink-0 border-1 w-5 h-5 ml-5 mr-3 rounded-md hover:bg-amber-100 hover:scale-90 cursor-pointer '}></button>
                <p className="mr-10 text-xl">Select/Unselect All</p>
                <button className="mr-5 text-xl text-gray-600 cursor-pointer hover:underline"
                    onClick={DeleteSelected}>Delete Selected</button>
            </div>
            {/* display items in cart */}
            {cartIDList.length > 0
                ? cartIDList.map(cartItem => {
                    const productsItem = productsList.find(item => item.id === cartItem.id)
                    if (!productsItem) return null
                        return (<CartItemCard key = {productsItem.id} 
                            productsItem = {productsItem} 
                            cartItem = {cartItem}
                            ChangeQuantity = {ChangeQuantity}
                            AddtoSelect = {AddtoSelect}
                            selectList = {selectList}/>)
                    })
                : <EmptyCart />}

        </div>
    )

}

export default CartItemList