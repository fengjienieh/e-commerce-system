import type { CartItem } from "../types/cart"
import type { Product } from "../types/products"

interface CartRightBarProps{
    productsList: Product[]
    cartIDList: CartItem[]
    selectList: number[]
}
function CartRightBar({productsList, cartIDList, selectList}: CartRightBarProps){

    const subtotal = cartIDList.filter((cartItem) => selectList.includes(cartItem.id))
        .reduce((total, cartItemReduce) => {
            const getPrice = productsList.find((item) => cartItemReduce.id === item.id)
            return total + cartItemReduce.quantity * (getPrice?.price ?? 0)
        }, 0)
        

    const shipping = subtotal >= 100 || selectList.length === 0 ? 0 : 12
    
    return(
        <div className="w-100 h-121 shrink-0 bg-white p-6 mt-3">
            <p className="text-4xl mb-8 font-medium">Order Summary</p>
            <div className="flex items-center justify-between mt-5 mr-5">
                <p className="text-2xl font-bold">Subtotal:</p>
                <p className="text-2xl font-medium">$
                    {subtotal.toFixed(2)}</p>
            </div>

            <div className="flex items-center justify-between mt-5 mr-5">
                <p className="text-2xl font-bold">Discount:</p>
                <p className="text-2xl font-medium">$0</p>
            </div>

            <div className="flex flex-col mt-5 mr-5">
                <div className="flex justify-between">
                    <p className="text-2xl font-bold">Shipping:</p>
                    <p className="text-2xl font-medium">${shipping}</p>
                </div>
                <p className="text-gray-500 text-sm">Free shipping on orders over $100</p>
            </div>
            
            
            <hr className="mt-12"></hr>
            <div className="flex items-center justify-between mt-3 mr-5">
                <p className="text-3xl font-bold">Total:</p>
                <p className="text-3xl font-medium">${(subtotal + shipping).toFixed(2)}</p>
            </div>
            <div className="flex flex-col justify-center mt-10">
                <button onClick={() => alert('Demo checkout successful!')} disabled={selectList.length === 0} 
                    className="bg-amber-300 rounded-md w-full h-15 text-3xl font-medium text-gray-700 cursor-pointer
                            disabled:bg-gray-300">Checkout</button>
                <p className="text-sm">* Demo only — No real payment will be processed.</p>
                
            </div>
            
        </div>
    )

}

export default CartRightBar