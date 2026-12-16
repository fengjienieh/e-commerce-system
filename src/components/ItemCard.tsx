import { useState } from "react"
import QuantityBtn from "./QuantityBtn"
import type { CartItem, CartOperation } from "../types/cart"
import type { Product } from "../types/products"

interface ItemCardProps{
  AddtoCart: (
    value: Product
  ) => void
  ChangeQuantity:(
    item: CartItem,
    operation: CartOperation
  ) => void
  cartItem: CartItem | undefined
  item: Product
}

function ItemCard({AddtoCart, ChangeQuantity, cartItem, item}: ItemCardProps){

  const[imgIndex, setImgIndex] = useState(0)

  function ChangeImage(operation: 0 | 1){
    setImgIndex(prev => operation 
      ? prev + 1 < item.images.length ? prev + 1 : 0
      : prev - 1 >= 0 ? prev - 1 : item.images.length - 1)
  }

  return(
    <div className='w-88 h-128 bg-white ml-4 mr-4 mb-4 flex-col p-3'>
      {/* img and change button */}
      <div className='relative'>
        {/* change button 1 */}
        {item.images.length > 1
        ? <button 
            onClick={() => ChangeImage(0)}
            className='absolute top-35 left-3 h-10 w-10 rounded-full pr-1 font-bold
            bg-gray-200/60 text-gray-400 text-2xl flex items-center justify-center
            hover:bg-gray-300/80 hover:text-gray-500'>
            <svg
              className='w-6 h-6'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='3'
              strokeLinecap='round'
              strokeLinejoin='round'>
              <path d='M15 6 L9 12 L15 18' />
            </svg>
          </button>
          : null}
        {/* image */}
        <img src={item.images[imgIndex]} className='bg-white inset-shadow-[0_1px_8px_0_rgba(0,0,0,0.1)] h-82'></img>
        {/* images bottom index */}
        {item.images.length > 1 
          ? <div className='flex absolute bottom-3 justify-center w-full'> 
              {item.images.map((img, index) => 
                {return imgIndex === index 
                  ? <button key={img} className='h-2 w-2 bg-gray-400 rounded-full ml-2 mr-2'></button> 
                  : <button key={img} className='h-2 w-2 bg-gray-400/40 rounded-full ml-2 mr-2'></button>}
                )}
            </div>
          : <button className='absolute'></button>}
        {/* change button 2 */}
        {item.images.length > 1
        ? <button 
            onClick={() => ChangeImage(1)}
            className='absolute top-35 right-3 h-10 w-10 rounded-full pl-1 font-bold
            bg-gray-200/60 text-gray-400 text-2xl flex items-center justify-center
            hover:bg-gray-300/80 hover:text-gray-500'>
            <svg
              className='w-6 h-6'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='3'
              strokeLinecap='round'
              strokeLinejoin='round'>
              <path d='M9 6 L15 12 L9 18' />
            </svg>
          </button>
          : <button className='absolute'></button>}                
      </div>

      <p className='text-2xl font-medium truncate cursor-pointer p-2 mt-2' title={item.title}>{item.title}</p>
      <p className='pl-2 line-clamp-2 cursor-pointer' title={item.description}>{item.description}</p>
      <div className='flex items-center justify-between mt-2'>
        <div className='flex items-center'>
          <span className='p-2 text-xl'>${item.price}</span>
          {item.stock > 0 
            ? item.stock >3 
              ? <span className='mt-0.5 text-green-500'>&#40; Stock: {item.stock} &#41;</span>
              : <span className='mt-0.5 text-red-500'>&#40; Stock: {item.stock} &#41;</span>
            : <span className='mt-0.5 text-red-500'>&#40; Stock: 0&#41;</span>
          }
        </div>
        {/* disable + button if quantity equal with stock */}
        {cartItem && cartItem.quantity > 0
          ? <QuantityBtn item={item} cartItem={cartItem} ChangeQuantity={ChangeQuantity}/>
          : <button onClick={() => AddtoCart(item)} disabled={item.stock === 0}
              className='w-28 h-9 bg-amber-300 mr-5 rounded-lg cursor-pointer 
                        hover:ring-1 hover:ring-amber-300/90 hover:bg-amber-300/90 
                        disabled:bg-gray-300 disabled:hover:ring-0 disabled:cursor-default'>Add</button>
        }
      </div>
    </div>
    )
}

export default ItemCard