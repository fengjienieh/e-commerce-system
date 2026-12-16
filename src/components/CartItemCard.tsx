import type { CartItem, CartOperation } from "../types/cart"
import type { Product } from "../types/products"
import QuantityBtn from "./QuantityBtn"

interface CartItemCardProps{
    productsItem: Product
    cartItem: CartItem
    ChangeQuantity:(
        item: CartItem,
        operation: CartOperation
    ) => void
    AddtoSelect:(
        item: number
    ) => void
    selectList: number[]
}

function CartItemCard({productsItem, cartItem, ChangeQuantity, AddtoSelect, selectList}:CartItemCardProps){

    return(
        <div className="flex bg-white mb-2 justify-between items-center">
            <div className="flex justify-start items-center">
                {/* select button */}
                {selectList.find(prev => prev === cartItem.id)
                    ?<button onClick={() => AddtoSelect(cartItem.id)}
                    className='cursor-pointer shrink-0 border-1 w-5 h-5 ml-5 mr-3 rounded-md bg-amber-300 hover:scale-90'></button>
                    :<button onClick={() => AddtoSelect(cartItem.id)}
                    className='cursor-pointer shrink-0 border-1 w-5 h-5 ml-5 mr-3 rounded-md hover:bg-amber-100  hover:scale-90'></button>}
                <img className="h-50 w-50 bg-white m-3 inset-shadow-[0_1px_8px_0_rgba(0,0,0,0.1)]" src={productsItem.thumbnail}></img>
                {/* title and description */}
                <div className="flex flex-col self-stretch justify-between">
                    <div className="flex flex-col mt-10">
                        <p className="text-3xl mb-2">{productsItem.title}</p>
                        <p className="line-clamp-2">{productsItem.description}</p>
                    </div>
                    <div className="flex items-end mb-10">
                        <p className="text-2xl">$ {(productsItem.price * cartItem.quantity).toFixed(2)}</p>
                        <p className="text-md ml-2">&#40; $ {productsItem.price} x 1 &#41; </p>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end ml-5 mr-8">
                <QuantityBtn cartItem={cartItem} ChangeQuantity={ChangeQuantity} item={productsItem}/>
                {/* delete button */}
                <div className="cursor-pointer hover:scale-115 hover:text-gray-500 ml-3" 
                    onClick={() => ChangeQuantity(cartItem, 'delete')}>
                    <svg
                        className="w-6 h-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        >
                        <path d="M6 6L18 18M18 6L6 18" />
                    </svg>
                </div>
            </div>
        </div>

    )
}

export default CartItemCard