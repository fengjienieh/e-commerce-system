import type { Product } from "../types/products"
import type { CartItem, CartOperation } from "../types/cart"

interface QuantityBtnProps{
    item: Product
    cartItem: CartItem
    ChangeQuantity: (
        item: CartItem,
        operation: CartOperation
    ) => void
}

function QuantityBtn({item, cartItem, ChangeQuantity}:QuantityBtnProps){

    return(
        <div className='flex h-9 rounded-md mr-5'>
            <button onClick={() => {
                ChangeQuantity(cartItem, '-')
            }} 
                className='bg-amber-300 cursor-pointer rounded-l-md h-9 w-9 hover:ring-1 hover:ring-amber-300/90 hover:bg-amber-300/90'>-</button>
            <p className='w-10 flex justify-center h-9 items-center inset-shadow-[0_0_5px_0_rgba(0,0,0,0.1)]'>{cartItem.quantity}</p>
            <button onClick={() => ChangeQuantity(cartItem, '+')} disabled={cartItem.quantity >= item.stock}
                className='bg-amber-300 cursor-pointer rounded-r-md h-9 w-9 hover:ring-1 hover:ring-amber-300/90 hover:bg-amber-300/90
                          disabled:bg-gray-300 disabled:hover:ring-0 disabled:cursor-default'>+</button>
        </div>
    )
}

export default QuantityBtn