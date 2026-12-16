import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router'
import useProducts from './hooks/useProducts.ts'
import Cart from './pages/Cart'
import './App.css'
import Home from './pages/Home'
import type { CartItem, CartOperation } from './types/cart'

function App() {
  const { productsList, categories, loading, error } = useProducts()
  /* get cart items */
  const[cartIDList, setCartIDList] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
    }
  )
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartIDList))
  }, [cartIDList])

  /* get selected items in cart */
  const[selectList, setSelectList] = useState<number[]>(() => {
      const savedSelect = localStorage.getItem('cartSelect')
      return savedSelect ? JSON.parse(savedSelect) : []
  })
  useEffect(() => {
      localStorage.setItem('cartSelect', JSON.stringify(selectList))
  }, [selectList])

  function ChangeQuantity(changingItem: CartItem, operation: CartOperation){
    setCartIDList(prev => prev.map(item => {
      if(changingItem.id === item.id){
        if(operation === '+'){
          return item.quantity < item.stock ? {...item, quantity: item.quantity + 1} : item
        }else if(operation === '-'){
          return item.quantity > 0 ? {...item, quantity: item.quantity - 1} : item
        }else if(operation === 'delete'){
          return {...item, quantity: 0}
        }
      }
      return item
    }
    ).filter(item => item.quantity > 0))
    /* delete from selectList */
    if (
      operation === 'delete' ||
      (operation === '-' && changingItem.quantity === 1)
    ){
      setSelectList((prev:number[]) => 
        prev.filter(item => item !== changingItem.id)
      )
    }
  }

  /* loading and error */
  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-3xl text-gray-500">
                Loading...
            </p>
        </div>
      )
  }
  if (error) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
            <p className="text-3xl text-red-500">
                {error}
            </p>

            <p className="text-gray-500">
                Please try again later.
            </p>

            <button
                onClick={() => window.location.reload()}
                className="bg-amber-300 px-6 py-2 rounded-lg cursor-pointer"
            >
                Retry
            </button>
        </div>
    )
  } 

  return(
    <>
      <Routes>
        <Route path="/" element={<Home
          productsList = {productsList}
          cartIDList = {cartIDList}
          categories = {categories}
          setCartIDList = {setCartIDList}
          ChangeQuantity = {ChangeQuantity}/>} />
        <Route path='/Cart' element={<Cart 
          productsList = {productsList}
          cartIDList = {cartIDList}
          ChangeQuantity = {ChangeQuantity} 
          setCartIDList = {setCartIDList}
          selectList={selectList}
          setSelectList={setSelectList}/>} />
      </Routes>


    </>
  )

}
export default App
