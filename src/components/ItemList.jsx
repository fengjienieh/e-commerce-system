import ItemCard from "./ItemCard"
function ItemList({finalDisplay, cartIDList, AddtoCart, ChangeQuantity}){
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