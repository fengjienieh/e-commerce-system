import ItemCard from "./ItemCard"
import type { Product } from "../types/products"
import type { CartItem, CartOperation } from "../types/cart"

interface ItemListProps{
  finalDisplay: Product[]
  cartIDList: CartItem[]
  AddtoCart:(
    item: Product
  ) => void
  ChangeQuantity:(
    item: CartItem,
    operation: CartOperation
  ) => void
}
function ItemList({finalDisplay, cartIDList, AddtoCart, ChangeQuantity}:ItemListProps){
    return(
      <>{finalDisplay.length > 0 
        ? finalDisplay.map((item) => {
          const cartItem = cartIDList.find(e => e.id === item.id)
          return <ItemCard key={item.id}
            AddtoCart = {AddtoCart}
            ChangeQuantity = {ChangeQuantity}
            cartItem = {cartItem}
            item = {item}/>
          }
        )
        : <p>No Result</p>}
      </>
    )
}

export default ItemList