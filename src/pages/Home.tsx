import { useState } from 'react'
import ItemList from '../components/ItemList'
import LeftBar from '../components/LeftBar'
import Header from '../components/Header'
import '../App.css'
import type { Category, Product, SortType } from '../types/products'
import type { CartItem, CartOperation } from '../types/cart'
import type { Dispatch, SetStateAction } from 'react'

interface HomeProps{
    productsList: Product[]
    cartIDList: CartItem[]
    categories: Category[]
    setCartIDList: Dispatch<SetStateAction<CartItem[]>> 
    ChangeQuantity: (
        item: CartItem,
        operation: CartOperation
    ) => void
}

function Home({productsList, cartIDList, categories, setCartIDList, ChangeQuantity}: HomeProps) {

    const[filterName, setFilterName] = useState('all')
    const[sort, setSort] = useState<SortType>('none')
    const[searchValue, setSearchValue] = useState('')

    const finalDisplay = productsList
        .filter((item) => item.category === filterName || filterName === 'all')
        .filter((item) => item.title.toLowerCase().includes(searchValue.toLowerCase().trim()))
        .sort((a, b) => 
            sort === 'none' 
            ? 0
            : sort === 'lowToHigh' ? a.price - b.price : b.price - a.price)

    function AddtoCart(addingItem: Product){
        setCartIDList(prev => [...prev, {id: addingItem.id, quantity: 1, stock: addingItem.stock}])
    }

  return(
    <>
        <Header
            setSearchValue = {setSearchValue}
            cartIDList = {cartIDList}/>
            
        <div className="w-full h-auto bg-gray-100">
            <LeftBar 
            filterName = {filterName} 
            categories = {categories} 
            setFilterName = {setFilterName}
            sort = {sort}
            setSort = {setSort}/>
            

            {/* item card div */}
            <div className='w-full flex flex-wrap pl-95 pt-28 min-h-screen'>
                <ItemList
                    finalDisplay = {finalDisplay}
                    cartIDList = {cartIDList}
                    AddtoCart = {AddtoCart}
                    ChangeQuantity = {ChangeQuantity}/>
            </div>
        </div>
    </>
  )

}

export default Home
